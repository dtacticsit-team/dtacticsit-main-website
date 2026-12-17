import type { ShapeId } from "@/data/companyData";

// Exact DTactics IT logo-inspired palette in normalized RGB [0..1]
const PALETTE: Array<[number, number, number]> = [
  [0.082, 0.608, 0.796], // Cyan Blue #159BCB
  [0.631, 0.059, 0.282], // Burgundy #A10F48
  [0.949, 0.604, 0.086], // Orange #F29A16
  [0.902, 0.773, 0.106], // Golden Yellow #E6C51B
  [0.510, 0.725, 0.137], // Lime Green #82B923
];

// Fast deterministic PRNG (Mulberry32)
function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fast smooth 3D gradient-like value noise for organic cortical gyri/sulci folds
function hash3(ix: number, iy: number, iz: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function noise3D(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = smooth(x - ix);
  const fy = smooth(y - iy);
  const fz = smooth(z - iz);

  const n000 = hash3(ix, iy, iz);
  const n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz);
  const n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1);
  const n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1);
  const n111 = hash3(ix + 1, iy + 1, iz + 1);

  const nx00 = n000 + (n100 - n000) * fx;
  const nx10 = n010 + (n110 - n010) * fx;
  const nx01 = n001 + (n101 - n001) * fx;
  const nx11 = n011 + (n111 - n011) * fx;

  const nxy0 = nx00 + (nx10 - nx00) * fy;
  const nxy1 = nx01 + (nx11 - nx01) * fy;

  return (nxy0 + (nxy1 - nxy0) * fz) * 2 - 1;
}

// Ridged multifractal noise that sculpts realistic sinuous gyri (ridges) & sulci (grooves)
function gyriFold(x: number, y: number, z: number): number {
  const n1 = 1 - Math.abs(noise3D(x * 2.1, y * 2.1, z * 2.1));
  const n2 = 1 - Math.abs(noise3D(x * 4.3 + 7.2, y * 4.3 - 3.1, z * 4.3 + 5.4));
  const wave = Math.sin(x * 4.8 + n1 * 2.6) * Math.cos(z * 4.2 - n2 * 2.2);
  return (n1 * n1 * 0.65 + n2 * 0.25 + wave * 0.18) - 0.5;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function setPt(arr: Float32Array, i: number, x: number, y: number, z: number): void {
  const k = i * 3;
  arr[k] = x;
  arr[k + 1] = y;
  arr[k + 2] = z;
}

// Helper: sample a point along a 3D line segment with cylindrical tube thickness
function sampleTube(
  rng: () => number,
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  radius: number
): [number, number, number] {
  const t = rng();
  const bx = x0 + (x1 - x0) * t;
  const by = y0 + (y1 - y0) * t;
  const bz = z0 + (z1 - z0) * t;

  const theta = rng() * Math.PI * 2;
  const r = Math.pow(rng(), 0.55) * radius;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dy, dz) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const tz = dz / len;

  // Build perpendicular basis
  const ux = Math.abs(ty) < 0.9 ? 0 : 1;
  const uy = Math.abs(ty) < 0.9 ? 1 : 0;
  const uz = 0;
  let nx = ty * uz - tz * uy;
  let ny = tz * ux - tx * uz;
  let nz = tx * uy - ty * ux;
  const nLen = Math.hypot(nx, ny, nz) || 1;
  nx /= nLen;
  ny /= nLen;
  nz /= nLen;
  const bx2 = ty * nz - tz * ny;
  const by2 = tz * nx - tx * nz;
  const bz2 = tx * ny - ty * nx;

  const c = Math.cos(theta) * r;
  const s = Math.sin(theta) * r;
  return [bx + nx * c + bx2 * s, by + ny * c + by2 * s, bz + nz * c + bz2 * s];
}

// Helper: sample a 3D box shell / edge-biased volume
function sampleBox(
  rng: () => number,
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  d: number,
  shellBias = 0.78
): [number, number, number] {
  let x = (rng() - 0.5) * w;
  let y = (rng() - 0.5) * h;
  let z = (rng() - 0.5) * d;
  if (rng() < shellBias) {
    const face = Math.floor(rng() * 3);
    if (face === 0) x = (rng() < 0.5 ? -0.5 : 0.5) * w;
    else if (face === 1) y = (rng() < 0.5 ? -0.5 : 0.5) * h;
    else z = (rng() < 0.5 ? -0.5 : 0.5) * d;
  }
  return [cx + x, cy + y, cz + z];
}

// 1. Procedural 3D Anatomical Digital Brain (2 hemispheres, gyri/sulci folds, central fissure, cerebellum)
function buildBrain(count: number): {
  positions: Float32Array;
  colors: Float32Array;
  randoms: Float32Array;
  scatterDirs: Float32Array;
  surfaceSamples: Float32Array;
} {
  const rng = createRng(20260517);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 4);
  const scatterDirs = new Float32Array(count * 3);
  const surfaceList: number[] = [];

  for (let i = 0; i < count; i++) {
    const u = rng();
    let x = 0;
    let y = 0;
    let z = 0;
    let ridgeVal = 0;

    if (u < 0.84) {
      // Main left/right cerebral hemispheres (oriented slightly angled for sculptural beauty)
      const side = i % 2 === 0 ? -1 : 1;
      // Fibonacci-like uniform sphere point
      const cosTheta = rng() * 2 - 1;
      const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));
      const phi = rng() * Math.PI * 2;

      let sx = sinTheta * Math.cos(phi);
      let sy = cosTheta;
      let sz = sinTheta * Math.sin(phi);

      // Flatten medial wall facing the longitudinal central fissure
      if (sx * side < 0) {
        sx *= 0.28;
      }

      // Anatomical shaping: elongated anterior-posterior (X axis in profile -> Z axis here, let's make Z depth and X width)
      const isSurface = rng() < 0.88;
      const shellR = isSurface ? 0.94 + rng() * 0.08 : 0.45 + rng() * 0.48;

      // Sculpted hemisphere ellipsoid (width ~1.05 per lobe, height ~1.22, front-to-back length ~1.88)
      x = side * (0.14 + (sx * side + 0.28) * 0.72) * shellR;
      y = sy * 1.18 * shellR;
      z = sz * 1.72 * shellR;

      // Temporal lobe lateral bulge lower-middle
      const tempFactor = Math.exp(-Math.pow((sy + 0.35) / 0.42, 2) - Math.pow((sz - 0.05) / 0.65, 2));
      x += side * tempFactor * 0.22;
      y -= tempFactor * 0.14;

      // Flatten underside gently and tuck frontal pole slightly
      if (y < -0.25) {
        y = -0.25 + (y + 0.25) * 0.62;
      }
      if (z > 0.4) {
        // Frontal lobe slightly sleeker curve
        const f = clamp((z - 0.4) / 1.4, 0, 1);
        x *= 1 - f * 0.16;
        y -= f * f * 0.16;
      } else if (z < -0.5) {
        // Occipital lobe slight lift for cerebellum cavity
        const o = clamp((-z - 0.5) / 1.3, 0, 1);
        y += o * 0.18;
      }

      // Sylvian fissure (lateral groove) indentation
      const sylvian = Math.exp(-Math.pow((sy + 0.12 - sz * 0.25) / 0.14, 2)) * clamp(Math.abs(sx), 0, 1);
      x -= side * sylvian * 0.13;

      // Central longitudinal fissure crisp gap
      const fissurePush = side * Math.max(0, 0.11 - Math.abs(x) * 0.25);
      x += fissurePush * 0.6;

      // Apply 3D ridged gyri/sulci cortical fold displacement
      const fold = gyriFold(x * 1.15, y * 1.15, z * 1.05);
      ridgeVal = fold;
      const disp = fold * (isSurface ? 0.22 : 0.08);
      const rLen = Math.hypot(x, y, z) || 1;
      x += (x / rLen) * disp;
      y += (y / rLen) * disp + 0.16;
      z += (z / rLen) * disp;

      // Slightly bias particle density upward to highlight cortical crown
      if (isSurface && surfaceList.length < 1800 * 3 && rng() < 0.15) {
        surfaceList.push(x, y, z);
      }
    } else if (u < 0.96) {
      // Dual-lobe Cerebellum nestled beneath occipital lobe (z < 0, y < -0.45)
      const side = rng() < 0.5 ? -1 : 1;
      const cosT = rng() * 2 - 1;
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
      const phi = rng() * Math.PI * 2;
      const sx = sinT * Math.cos(phi);
      const sy = cosT;
      const sz = sinT * Math.sin(phi);
      const striation = Math.sin(sy * 18.0 + sz * 4.0) * 0.045;
      x = side * (0.42 + sx * 0.42) + sx * striation;
      y = -0.78 + sy * 0.36 + striation * 0.5;
      z = -0.82 + sz * 0.52;
      ridgeVal = striation * 6;
    } else {
      // Subtle Brainstem taper below central-posterior base
      const t = rng();
      const angle = rng() * Math.PI * 2;
      const radius = (0.32 * (1 - t * 0.52)) * (0.75 + rng() * 0.25);
      x = Math.cos(angle) * radius;
      y = -0.72 - t * 0.92;
      z = -0.18 - t * 0.34 + Math.sin(angle) * radius * 0.85;
      ridgeVal = 0.1;
    }

    // Rotate brain slightly around Y so a dramatic 3/4 view faces the viewer initially
    const rotAngle = 0.98;
    const c = Math.cos(rotAngle);
    const s = Math.sin(rotAngle);
    const rx = x * c + z * s;
    const rz = -x * s + z * c;

    setPt(positions, i, rx, y, rz);

    // Spatially structured yet organic 5-brand-color neural lobe shading
    // Matches the luminous cyan / burgundy / orange / golden yellow / lime green atlas
    let baseIdx = 0;
    const nColor = noise3D(rx * 1.4, y * 1.4, rz * 1.4) * 0.45;
    if (rng() < 0.14) {
      // Cross-lobe sparkling accents for cohesion
      baseIdx = Math.floor(rng() * PALETTE.length);
    } else if (rx + nColor < -0.75 && y < -0.15) {
      baseIdx = 4; // Lime Green (lower-front/cerebellum accent)
    } else if (rx + nColor < -0.45) {
      baseIdx = 0; // Cyan Blue
    } else if (rx + nColor < 0.22 && y > -0.15) {
      baseIdx = 1; // Burgundy (crown / parietal)
    } else if (rx + nColor < 0.98) {
      baseIdx = y > 0.25 || ridgeVal > 0.18 ? 3 : 2; // Golden Yellow / Orange
    } else {
      baseIdx = y < 0.05 ? 4 : 2; // Lime Green / Orange
    }

    const col = PALETTE[baseIdx];
    // Boost brightness along gyri ridges, deepen gently in sulci grooves
    const ridgeBoost = clamp(0.88 + ridgeVal * 0.65 + (rng() - 0.5) * 0.18, 0.58, 1.35);
    // Keep burgundy slightly more luminous in additive blending
    const lumFix = baseIdx === 1 ? 1.28 : 1.04;
    colors[i * 3] = clamp(col[0] * ridgeBoost * lumFix, 0, 1);
    colors[i * 3 + 1] = clamp(col[1] * ridgeBoost * lumFix, 0, 1);
    colors[i * 3 + 2] = clamp(col[2] * ridgeBoost * lumFix, 0, 1);

    // Per-particle random vector: (delay, sizeMultiplier, phase, driftSpeed)
    randoms[i * 4] = rng();
    randoms[i * 4 + 1] = rng() < 0.08 ? 1.45 + rng() * 0.95 : 0.62 + rng() * 0.72;
    randoms[i * 4 + 2] = rng() * Math.PI * 2;
    randoms[i * 4 + 3] = 0.55 + rng() * 0.9;

    // Radial outward scatter direction with slight organic wobble for explosion
    const dirLen = Math.hypot(rx, y, rz) || 1;
    const spread = 3.2 + Math.pow(rng(), 0.75) * 6.8;
    scatterDirs[i * 3] = (rx / dirLen + (rng() - 0.5) * 0.45) * spread * 1.25;
    scatterDirs[i * 3 + 1] = (y / dirLen + (rng() - 0.5) * 0.45) * spread * 0.88;
    scatterDirs[i * 3 + 2] = (rz / dirLen + (rng() - 0.5) * 0.55) * spread * 0.95;
  }

  return {
    positions,
    colors,
    randoms,
    scatterDirs,
    surfaceSamples: new Float32Array(surfaceList),
  };
}

// 2. Full-viewport organic nebula scatter shape
function buildScatter(count: number, brainPos: Float32Array, scatterDirs: Float32Array): Float32Array {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const k = i * 3;
    arr[k] = brainPos[k] * 0.4 + scatterDirs[k] * 0.92;
    arr[k + 1] = brainPos[k + 1] * 0.4 + scatterDirs[k + 1] * 0.85;
    arr[k + 2] = brainPos[k + 2] * 0.35 + scatterDirs[k + 2] * 0.65 - 1.2;
  }
  return arr;
}

// Service 1: Web Design — 3D Browser Window & Responsive Layout Grid
function buildWebDesign(count: number): Float32Array {
  const rng = createRng(1001);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rng();
    let p: [number, number, number];
    if (u < 0.36) {
      // Outer browser frame perimeter
      const edge = Math.floor(rng() * 4);
      if (edge === 0) p = sampleTube(rng, -2.25, 1.45, 0, 2.25, 1.45, 0, 0.09);
      else if (edge === 1) p = sampleTube(rng, -2.25, -1.45, 0, 2.25, -1.45, 0, 0.09);
      else if (edge === 2) p = sampleTube(rng, -2.25, -1.45, 0, -2.25, 1.45, 0, 0.09);
      else p = sampleTube(rng, 2.25, -1.45, 0, 2.25, 1.45, 0, 0.09);
    } else if (u < 0.48) {
      // Top browser bar divider + 3 window control dots
      if (rng() < 0.65) {
        p = sampleTube(rng, -2.22, 1.02, 0.04, 2.22, 1.02, 0.04, 0.055);
      } else {
        const d = Math.floor(rng() * 3);
        const cx = -1.88 + d * 0.28;
        const a = rng() * Math.PI * 2;
        const r = rng() * 0.085;
        p = [cx + Math.cos(a) * r, 1.24 + Math.sin(a) * r, 0.08 + (rng() - 0.5) * 0.06];
      }
    } else if (u < 0.72) {
      // Floating hero wireframe block in front depth plane
      p = sampleBox(rng, 0, 0.34, 0.26, 3.65, 0.88, 0.14, 0.88);
    } else if (u < 0.9) {
      // Two balanced grid cards beneath
      const col = rng() < 0.5 ? -0.98 : 0.98;
      p = sampleBox(rng, col, -0.72, 0.18, 1.72, 0.88, 0.12, 0.88);
    } else {
      // Diagonal accent cursor pointer floating in foreground
      const side = rng();
      if (side < 0.45) p = sampleTube(rng, 1.15, -0.35, 0.65, 1.68, -1.18, 0.65, 0.06);
      else if (side < 0.8) p = sampleTube(rng, 1.15, -0.35, 0.65, 1.88, -0.82, 0.65, 0.06);
      else p = sampleTube(rng, 1.68, -1.18, 0.65, 1.88, -0.82, 0.65, 0.06);
    }
    setPt(arr, i, p[0], p[1], p[2]);
  }
  return arr;
}

// Service 2: Web Development — Bold 3D Code Brackets `< / >`
function buildCodeBrackets(count: number): Float32Array {
  const rng = createRng(1002);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rng();
    const r = 0.21;
    let p: [number, number, number];
    if (u < 0.19) {
      // `<` upper
      p = sampleTube(rng, -0.92, 1.28, 0, -2.28, 0, 0, r);
    } else if (u < 0.38) {
      // `<` lower
      p = sampleTube(rng, -2.28, 0, 0, -0.92, -1.28, 0, r);
    } else if (u < 0.57) {
      // `>` upper
      p = sampleTube(rng, 0.92, 1.28, 0, 2.28, 0, 0, r);
    } else if (u < 0.76) {
      // `>` lower
      p = sampleTube(rng, 2.28, 0, 0, 0.92, -1.28, 0, r);
    } else if (u < 0.95) {
      // `/` center slash with subtle forward depth
      p = sampleTube(rng, 0.48, 1.48, 0.14, -0.48, -1.48, -0.14, r * 0.92);
    } else {
      // Subtle floating halo syntax dust
      const a = rng() * Math.PI * 2;
      const rad = 2.05 + rng() * 0.35;
      p = [Math.cos(a) * rad, Math.sin(a) * rad * 0.72, (rng() - 0.5) * 0.6];
    }
    setPt(arr, i, p[0], p[1], p[2]);
  }
  return arr;
}

// Service 3: UI / UX Design — Stacked Isometric 3D Artboard Layers + Precision Ring
function buildUiUxLayers(count: number): Float32Array {
  const rng = createRng(1003);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rng();
    let x = 0;
    let y = 0;
    let z = 0;
    if (u < 0.78) {
      // 3 stacked diamond planes
      const layer = Math.floor(rng() * 3);
      const yOffset = (layer - 1) * 0.78;
      const s = 1.68 - Math.abs(layer - 1) * 0.08;
      const edgeOnly = layer > 0 || rng() < 0.78;
      let lx = (rng() * 2 - 1) * s;
      let lz = (rng() * 2 - 1) * s;
      if (edgeOnly && rng() < 0.82) {
        if (rng() < 0.5) lx = (rng() < 0.5 ? -1 : 1) * s * (0.94 + rng() * 0.06);
        else lz = (rng() < 0.5 ? -1 : 1) * s * (0.94 + rng() * 0.06);
      }
      // Rotate 45 deg and tilt slightly for crisp stacked layer silhouette
      const c45 = 0.7071;
      const rx = (lx - lz) * c45;
      const rz = (lx + lz) * c45;
      const tilt = 0.62;
      x = rx;
      y = yOffset + rz * Math.sin(tilt) + (rng() - 0.5) * 0.06;
      z = rz * Math.cos(tilt);
    } else {
      // Floating Bezier arc & node dots above top layer
      const t = rng();
      const angle = Math.PI * (0.12 + t * 0.76);
      const rad = 1.55;
      if (rng() < 0.72) {
        x = Math.cos(angle) * rad + (rng() - 0.5) * 0.08;
        y = 0.65 + Math.sin(angle) * 0.95 + (rng() - 0.5) * 0.08;
        z = 0.75 + (rng() - 0.5) * 0.08;
      } else {
        // 3 node anchor points along the curve
        const node = Math.floor(rng() * 3);
        const na = node === 0 ? Math.PI * 0.12 : node === 1 ? Math.PI * 0.5 : Math.PI * 0.88;
        const th = rng() * Math.PI * 2;
        const rr = rng() * 0.16;
        x = Math.cos(na) * rad + Math.cos(th) * rr;
        y = 0.65 + Math.sin(na) * 0.95 + Math.sin(th) * rr;
        z = 0.78 + (rng() - 0.5) * 0.14;
      }
    }
    setPt(arr, i, x, y, z);
  }
  return arr;
}

// Service 4: Cloud Services — Volumetric 3D Cloud + Subtle Data Beams
function buildCloud(count: number): Float32Array {
  const rng = createRng(1004);
  const arr = new Float32Array(count * 3);
  const lobes: Array<[number, number, number, number]> = [
    [-1.22, -0.05, 0, 0.88],
    [-0.42, 0.52, 0.08, 1.12],
    [0.56, 0.42, -0.04, 1.02],
    [1.32, -0.08, 0.02, 0.82],
    [0.05, -0.28, 0.05, 0.95],
  ];

  for (let i = 0; i < count; i++) {
    const u = rng();
    if (u < 0.86) {
      const lobe = lobes[Math.floor(rng() * lobes.length)];
      const cosT = rng() * 2 - 1;
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
      const phi = rng() * Math.PI * 2;
      const shell = rng() < 0.82 ? 0.9 + rng() * 0.12 : 0.4 + rng() * 0.5;
      const r = lobe[3] * shell;
      const x = lobe[0] + sinT * Math.cos(phi) * r;
      let y = lobe[1] + cosT * r;
      const z = lobe[2] + sinT * Math.sin(phi) * r * 0.72;
      // Clean flat cloud base
      if (y < -0.78) y = -0.78 + (y + 0.78) * 0.18;
      setPt(arr, i, x, y + 0.22, z);
    } else {
      // 3 crisp vertical sync streams below the cloud base
      const streamIdx = Math.floor(rng() * 3) - 1;
      const x = streamIdx * 0.82 + (rng() - 0.5) * 0.09;
      const y = -0.68 - rng() * 0.95;
      const z = (rng() - 0.5) * 0.14;
      setPt(arr, i, x, y, z);
    }
  }
  return arr;
}

// Service 5: Digital Marketing — Ascending 3D Growth Bars & Sweeping Signal Arrow
function buildGrowthChart(count: number): Float32Array {
  const rng = createRng(1005);
  const arr = new Float32Array(count * 3);
  const bars: Array<[number, number]> = [
    [-1.45, 0.95],
    [-0.48, 1.48],
    [0.48, 2.02],
    [1.45, 2.68],
  ];

  for (let i = 0; i < count; i++) {
    const u = rng();
    let p: [number, number, number];
    if (u < 0.62) {
      const b = bars[Math.floor(rng() * bars.length)];
      const h = b[1];
      p = sampleBox(rng, b[0], -1.35 + h * 0.5, 0, 0.58, h, 0.52, 0.88);
    } else if (u < 0.76) {
      // Base axis line
      p = sampleTube(rng, -2.05, -1.38, 0, 2.05, -1.38, 0, 0.08);
    } else if (u < 0.9) {
      // Rising trendline sweeping above the bars
      const seg = rng();
      if (seg < 0.34) p = sampleTube(rng, -1.55, -0.05, 0.42, -0.48, 0.52, 0.42, 0.1);
      else if (seg < 0.67) p = sampleTube(rng, -0.48, 0.52, 0.42, 0.48, 0.95, 0.42, 0.1);
      else p = sampleTube(rng, 0.48, 0.95, 0.42, 1.62, 1.72, 0.42, 0.1);
    } else {
      // Arrowhead
      if (rng() < 0.5) p = sampleTube(rng, 1.62, 1.72, 0.42, 1.08, 1.72, 0.42, 0.09);
      else p = sampleTube(rng, 1.62, 1.72, 0.42, 1.48, 1.18, 0.42, 0.09);
    }
    setPt(arr, i, p[0], p[1], p[2]);
  }
  return arr;
}

// Service 6: Custom Programming — 3D Precision 10-Tooth Gear
function buildGear(count: number): Float32Array {
  const rng = createRng(1006);
  const arr = new Float32Array(count * 3);
  const teeth = 10;

  for (let i = 0; i < count; i++) {
    const u = rng();
    const depth = (rng() - 0.5) * 0.62;
    let x = 0;
    let y = 0;

    if (u < 0.52) {
      // Outer toothed rim
      const theta = rng() * Math.PI * 2;
      const toothPhase = ((theta / (Math.PI * 2)) * teeth) % 1;
      const isTooth = toothPhase > 0.22 && toothPhase < 0.72;
      const outerR = isTooth ? 1.98 : 1.54;
      const innerR = 1.24;
      const r = rng() < 0.65 ? outerR - rng() * 0.12 : innerR + rng() * (outerR - innerR);
      x = Math.cos(theta) * r;
      y = Math.sin(theta) * r;
    } else if (u < 0.78) {
      // Inner hub ring
      const theta = rng() * Math.PI * 2;
      const r = 0.55 + rng() * 0.26;
      x = Math.cos(theta) * r;
      y = Math.sin(theta) * r;
    } else {
      // 5 structural spokes linking hub and rim
      const spoke = Math.floor(rng() * 5);
      const baseAngle = (spoke / 5) * Math.PI * 2;
      const r = 0.74 + rng() * 0.58;
      const spread = (rng() - 0.5) * 0.24;
      x = Math.cos(baseAngle) * r - Math.sin(baseAngle) * spread;
      y = Math.sin(baseAngle) * r + Math.cos(baseAngle) * spread;
    }
    setPt(arr, i, x, y, depth);
  }
  return arr;
}

// Service 7: POS & Retail Solutions — 3D Smart Terminal & Contactless Payment Waves
function buildPosTerminal(count: number): Float32Array {
  const rng = createRng(1007);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rng();
    let p: [number, number, number];
    if (u < 0.44) {
      // Rounded tablet / smart POS screen body
      p = sampleBox(rng, -0.25, 0.28, 0, 2.35, 1.72, 0.22, 0.9);
    } else if (u < 0.62) {
      // Screen grid buttons inside POS display
      const col = (Math.floor(rng() * 3) - 1) * 0.62;
      const row = (Math.floor(rng() * 2) - 0.5) * 0.56;
      p = sampleBox(rng, -0.25 + col, 0.28 + row, 0.16, 0.42, 0.36, 0.06, 0.85);
    } else if (u < 0.78) {
      // Terminal stand + base plate
      if (rng() < 0.45) {
        p = sampleBox(rng, -0.25, -0.96, -0.18, 0.52, 0.86, 0.24, 0.85);
      } else {
        p = sampleBox(rng, -0.1, -1.42, 0, 2.25, 0.16, 1.15, 0.88);
      }
    } else {
      // 3 concentric contactless payment wave arcs on right side
      const arcIdx = Math.floor(rng() * 3);
      const rad = 0.42 + arcIdx * 0.34;
      const a = -0.82 + rng() * 1.64;
      p = [
        1.22 + Math.cos(a) * rad + (rng() - 0.5) * 0.06,
        0.48 + Math.sin(a) * rad + (rng() - 0.5) * 0.06,
        0.22 + (rng() - 0.5) * 0.12,
      ];
    }
    setPt(arr, i, p[0] - 0.36, p[1], p[2]);
  }
  return arr;
}

// Legacy DevOps shape kept for compatibility with stored scene presets.
function buildInfinityLoop(count: number): Float32Array {
  const rng = createRng(1008);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const t = rng() * Math.PI * 2;
    const sinT = Math.sin(t);
    const cosT = Math.cos(t);
    const denom = 1 + sinT * sinT;
    const scale = 2.35;
    const cx = (scale * cosT) / denom;
    const cy = (scale * sinT * cosT) / denom * 1.18;
    const cz = sinT * 0.42;

    const phi = rng() * Math.PI * 2;
    const tubeR = (rng() < 0.82 ? 0.24 + rng() * 0.09 : rng() * 0.24);
    const x = cx + Math.cos(phi) * tubeR * 0.72;
    const y = cy + Math.sin(phi) * tubeR;
    const z = cz + Math.cos(phi + t * 2) * tubeR * 0.85;
    setPt(arr, i, x, y, z);
  }
  return arr;
}

// Legacy quality-assurance shape kept for compatibility with stored scene presets.
function buildShield(count: number): Float32Array {
  const rng = createRng(1009);
  const arr = new Float32Array(count * 3);

  const shieldHalfWidth = (v: number): number => {
    // v in [0 (bottom tip) .. 1 (top crown)]
    if (v < 0.55) {
      return Math.pow(v / 0.55, 0.68) * 1.52;
    }
    const t = (v - 0.55) / 0.45;
    return 1.52 * (1 - t * t * 0.14);
  };

  for (let i = 0; i < count; i++) {
    const u = rng();
    if (u < 0.72) {
      const v = rng();
      const maxW = shieldHalfWidth(v);
      const yBase = -1.85 + v * 3.45;
      const isEdge = rng() < 0.58 || v > 0.94;
      const side = rng() < 0.5 ? -1 : 1;
      const x = isEdge && v <= 0.94 ? side * maxW * (0.9 + rng() * 0.1) : (rng() * 2 - 1) * maxW;
      // Subtle curved shield top peak
      const topArch = v > 0.85 ? Math.cos((x / 1.52) * Math.PI * 0.5) * 0.24 : 0;
      const y = yBase + topArch;
      // Curved 3D shield belly in Z
      const zCurve = Math.cos((x / 1.6) * Math.PI * 0.45) * 0.48 - 0.2;
      const z = zCurve + (rng() - 0.5) * (isEdge ? 0.22 : 0.08);
      setPt(arr, i, x, y, z);
    } else {
      // Crisp 3D glowing checkmark centered in front of the shield
      let p: [number, number, number];
      if (rng() < 0.36) {
        p = sampleTube(rng, -0.76, -0.05, 0.46, -0.18, -0.64, 0.52, 0.16);
      } else {
        p = sampleTube(rng, -0.18, -0.64, 0.52, 0.84, 0.56, 0.46, 0.16);
      }
      setPt(arr, i, p[0], p[1], p[2]);
    }
  }
  return arr;
}

// Service 8: AI Agents  &  Agentic AI  — connected autonomous-agent network
function buildAgentNetwork(count: number): Float32Array {
  const rng = createRng(1008);
  const arr = new Float32Array(count * 3);
  const nodes: Array<[number, number, number]> = [
    [0, 0, 0.15],
    [-1.65, 0.95, 0],
    [1.65, 0.95, 0],
    [-1.45, -1.05, 0.1],
    [1.45, -1.05, 0.1],
  ];

  for (let i = 0; i < count; i++) {
    if (i % 5 === 0) {
      const node = nodes[Math.floor(rng() * nodes.length)];
      const phi = rng() * Math.PI * 2;
      const r = Math.pow(rng(), 0.55) * 0.42;
      setPt(arr, i, node[0] + Math.cos(phi) * r, node[1] + Math.sin(phi) * r, node[2] + (rng() - 0.5) * 0.24);
    } else {
      const from = nodes[1 + Math.floor(rng() * 4)];
      const to = nodes[Math.floor(rng() * nodes.length)];
      const p = sampleTube(rng, from[0], from[1], from[2], to[0], to[1], to[2], 0.055);
      setPt(arr, i, p[0], p[1], p[2]);
    }
  }
  return arr;
}

// Service 9: AI Automation — connected workflow nodes and directional process rails
function buildAutomationFlow(count: number): Float32Array {
  const rng = createRng(1009);
  const arr = new Float32Array(count * 3);
  const boxes: Array<[number, number, number]> = [
    [-1.9, 0.9, 0],
    [-0.65, 0.9, 0],
    [0.65, -0.15, 0],
    [1.9, -0.15, 0],
  ];

  for (let i = 0; i < count; i++) {
    if (i % 4 === 0) {
      const box = boxes[Math.floor(rng() * boxes.length)];
      const p = sampleBox(rng, box[0], box[1], box[2], 0.72, 0.72, 0.28, 0.72);
      setPt(arr, i, p[0], p[1], p[2]);
    } else {
      const segment = Math.floor(rng() * (boxes.length - 1));
      const a = boxes[segment];
      const b = boxes[segment + 1];
      const p = sampleTube(rng, a[0], a[1], a[2], b[0], b[1], b[2], 0.045);
      setPt(arr, i, p[0], p[1], p[2]);
    }
  }
  return arr;
}

// Service 10: AI & Machine Learning — 3D Neural Core & Interconnected Orbital Rings
function buildNeuralCore(count: number): Float32Array {
  const rng = createRng(1010);
  const arr = new Float32Array(count * 3);

  // 12 icosahedron vertices for neural nodes
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawNodes: Array<[number, number, number]> = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  const nodes: Array<[number, number, number]> = rawNodes.map(([nx, ny, nz]) => {
    const l = Math.hypot(nx, ny, nz);
    return [(nx / l) * 1.48, (ny / l) * 1.48, (nz / l) * 1.48];
  });

  for (let i = 0; i < count; i++) {
    const u = rng();
    if (u < 0.26) {
      // Dense glowing central AI core sphere
      const cosT = rng() * 2 - 1;
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
      const a = rng() * Math.PI * 2;
      const r = 0.62 * (0.72 + rng() * 0.28);
      setPt(arr, i, sinT * Math.cos(a) * r, cosT * r, sinT * Math.sin(a) * r);
    } else if (u < 0.56) {
      // 12 outer neural cluster nodes
      const node = nodes[Math.floor(rng() * nodes.length)];
      const cosT = rng() * 2 - 1;
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
      const a = rng() * Math.PI * 2;
      const r = 0.22 * Math.pow(rng(), 0.45);
      setPt(
        arr,
        i,
        node[0] + sinT * Math.cos(a) * r,
        node[1] + cosT * r,
        node[2] + sinT * Math.sin(a) * r
      );
    } else if (u < 0.78) {
      // Synaptic links connecting core to outer nodes
      const node = nodes[Math.floor(rng() * nodes.length)];
      const p = sampleTube(rng, 0, 0, 0, node[0], node[1], node[2], 0.045);
      setPt(arr, i, p[0], p[1], p[2]);
    } else {
      // 3 tilted gyroscopic electron/data rings
      const ring = Math.floor(rng() * 3);
      const a = rng() * Math.PI * 2;
      const r = 2.02 + (rng() - 0.5) * 0.08;
      const lx = Math.cos(a) * r;
      const ly = Math.sin(a) * r;
      if (ring === 0) setPt(arr, i, lx, ly * 0.35, ly * 0.94);
      else if (ring === 1) setPt(arr, i, lx * 0.7, ly * 0.78, lx * 0.7 - ly * 0.25);
      else setPt(arr, i, lx * 0.7, -ly * 0.78, -lx * 0.7 + ly * 0.25);
    }
  }
  return arr;
}

// Flowing horizontal 3D ribbon stream (for Horizontal 3D Showcase chapter)
function buildStream(count: number): Float32Array {
  const rng = createRng(2001);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const strand = i % 3;
    const t = rng();
    const x = (t - 0.5) * 16.5;
    const phase = strand * ((Math.PI * 2) / 3);
    const waveY =
      Math.sin(x * 0.55 + phase) * 0.85 + Math.cos(x * 1.15 - phase * 0.7) * 0.28;
    const waveZ = Math.cos(x * 0.48 + phase) * 1.15 - 1.4;
    const spread = (rng() - 0.5) * (rng() < 0.75 ? 0.42 : 1.35);
    const spreadZ = (rng() - 0.5) * 0.65;
    setPt(arr, i, x, waveY + spread, waveZ + spreadZ);
  }
  return arr;
}

// 3D Neural Network Globe (for Technology chapter)
function buildGlobe(count: number): Float32Array {
  const rng = createRng(2002);
  const arr = new Float32Array(count * 3);
  const R = 2.08;

  for (let i = 0; i < count; i++) {
    const u = rng();
    if (u < 0.22) {
      // Crisp latitude rings
      const latIdx = Math.floor(rng() * 7) - 3;
      const lat = (latIdx / 4) * (Math.PI * 0.46);
      const lon = rng() * Math.PI * 2;
      const r = R + (rng() - 0.5) * 0.035;
      setPt(
        arr,
        i,
        r * Math.cos(lat) * Math.cos(lon),
        r * Math.sin(lat),
        r * Math.cos(lat) * Math.sin(lon)
      );
    } else if (u < 0.42) {
      // Crisp longitude meridians
      const lonIdx = Math.floor(rng() * 12);
      const lon = (lonIdx / 12) * Math.PI * 2;
      const lat = (rng() - 0.5) * Math.PI;
      const r = R + (rng() - 0.5) * 0.035;
      setPt(
        arr,
        i,
        r * Math.cos(lat) * Math.cos(lon),
        r * Math.sin(lat),
        r * Math.cos(lat) * Math.sin(lon)
      );
    } else if (u < 0.9) {
      // Fibonacci sphere with subtle noise-based continental density modulation
      const cosT = rng() * 2 - 1;
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
      const lon = rng() * Math.PI * 2;
      const nx = sinT * Math.cos(lon);
      const ny = cosT;
      const nz = sinT * Math.sin(lon);
      const n = noise3D(nx * 2.2, ny * 2.2, nz * 2.2);
      const r = R + (n > 0.05 ? 0.045 : -0.025) + (rng() - 0.5) * 0.04;
      setPt(arr, i, nx * r, ny * r, nz * r);
    } else {
      // Tilted equatorial satellite orbit ring
      const a = rng() * Math.PI * 2;
      const r = 2.68 + (rng() - 0.5) * 0.07;
      const tilt = 0.34;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      setPt(arr, i, x, z * Math.sin(tilt), z * Math.cos(tilt));
    }
  }
  return arr;
}

// DTactics IT Ribbon "D" Logo Mark (3D sculpted silhouette for Contact reassembly)
function buildLogoD(count: number): Float32Array {
  const rng = createRng(2003);
  const arr = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const u = rng();
    let x = 0;
    let y = 0;
    let z = (rng() - 0.5) * 0.42;

    if (u < 0.3) {
      // Left vertical ribbon spine (matches cyan ribbon of D'Tactics mark)
      const t = rng();
      const w = (rng() - 0.5) * 0.54;
      x = -1.28 + w + Math.sin(t * Math.PI) * 0.04;
      y = -1.22 + t * 2.95;
      z = Math.sin(t * Math.PI * 0.9) * 0.24 + (rng() - 0.5) * 0.16;
    } else if (u < 0.52) {
      // Top horizontal-to-curved purple/burgundy arch ribbon
      const t = rng();
      const w = (rng() - 0.5) * 0.48;
      if (t < 0.52) {
        const s = t / 0.52;
        x = -1.18 + s * 1.48;
        y = 1.48 + w * 0.92;
        z = -0.14 + s * 0.28 + (rng() - 0.5) * 0.14;
      } else {
        const s = (t - 0.52) / 0.48;
        const a = Math.PI * 0.5 * (1 - s);
        const r = 1.28 + w * 0.85;
        x = 0.24 + Math.cos(a) * r;
        y = 0.2 + Math.sin(a) * r;
        z = 0.16 + (rng() - 0.5) * 0.16;
      }
    } else if (u < 0.78) {
      // Right vertical-to-lower-curve orange/yellow ribbon
      const t = rng();
      const w = (rng() - 0.5) * 0.5;
      if (t < 0.52) {
        const s = t / 0.52;
        x = 1.26 + w;
        y = 0.38 - s * 1.15;
        z = 0.12 - s * 0.18 + (rng() - 0.5) * 0.15;
      } else {
        const s = (t - 0.52) / 0.48;
        const a = -Math.PI * 0.5 * s;
        const r = 1.08 + w * 0.85;
        x = 0.2 + Math.cos(a) * r;
        y = -0.72 + Math.sin(a) * r;
        z = -0.05 + (rng() - 0.5) * 0.15;
      }
    } else {
      // Bottom lime-green curved return swoop (stops with open signature notch at bottom-left)
      const t = rng();
      const w = (rng() - 0.5) * 0.48;
      x = 0.35 - t * 1.18;
      y = -1.56 + Math.sin(t * Math.PI * 0.7) * 0.22 + w * 0.9;
      z = 0.18 - t * 0.22 + (rng() - 0.5) * 0.14;
    }

    setPt(arr, i, x, y, z);
  }
  return arr;
}

export interface SynapseData {
  positions: Float32Array;
  scatterDirs: Float32Array;
  lineUvs: Float32Array; // 0 at start, 1 at end
  phases: Float32Array;
  colors: Float32Array;
  vertexCount: number;
}

// Build animated neural synapse line segments between nearby brain cortical points
function buildBrainSynapses(
  brainPos: Float32Array,
  brainScatter: Float32Array,
  count: number,
  maxLines = 420
): SynapseData {
  const rng = createRng(9901);
  const sampleCount = Math.min(720, count);
  const stride = Math.max(1, Math.floor(count / sampleCount));
  const indices: number[] = [];
  for (let i = 0; i < count && indices.length < sampleCount; i += stride) {
    indices.push(i);
  }

  const posOut: number[] = [];
  const scatOut: number[] = [];
  const uvOut: number[] = [];
  const phaseOut: number[] = [];
  const colOut: number[] = [];

  const minD2 = 0.16 * 0.16;
  const maxD2 = 0.62 * 0.62;
  let lines = 0;

  for (let a = 0; a < indices.length && lines < maxLines; a++) {
    const ia = indices[a] * 3;
    const ax = brainPos[ia];
    const ay = brainPos[ia + 1];
    const az = brainPos[ia + 2];

    let linksForA = 0;
    for (let b = a + 1; b < indices.length && linksForA < 2 && lines < maxLines; b++) {
      const ib = indices[b] * 3;
      const dx = brainPos[ib] - ax;
      const dy = brainPos[ib + 1] - ay;
      const dz = brainPos[ib + 2] - az;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > minD2 && d2 < maxD2 && rng() < 0.42) {
        const phase = rng() * 10;
        // Alternate cyan (#159BCB), orange (#F29A16), and subtle gold (#E6C51B) synapse pulses
        const cPick = rng();
        const col: [number, number, number] =
          cPick < 0.56
            ? [0.16, 0.76, 0.98]
            : cPick < 0.9
            ? [1.0, 0.64, 0.14]
            : [0.95, 0.84, 0.22];

        posOut.push(ax, ay, az, brainPos[ib], brainPos[ib + 1], brainPos[ib + 2]);
        scatOut.push(
          brainScatter[ia],
          brainScatter[ia + 1],
          brainScatter[ia + 2],
          brainScatter[ib],
          brainScatter[ib + 1],
          brainScatter[ib + 2]
        );
        uvOut.push(0, 1);
        phaseOut.push(phase, phase);
        colOut.push(col[0], col[1], col[2], col[0], col[1], col[2]);

        lines++;
        linksForA++;
      }
    }
  }

  return {
    positions: new Float32Array(posOut),
    scatterDirs: new Float32Array(scatOut),
    lineUvs: new Float32Array(uvOut),
    phases: new Float32Array(phaseOut),
    colors: new Float32Array(colOut),
    vertexCount: lines * 2,
  };
}

// Convert geographic lat/lon to 3D globe coordinates
export function latLonToVec3(latDeg: number, lonDeg: number, radius = 2.1): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = ((lonDeg + 10) * Math.PI) / 180;
  return [
    radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon),
  ];
}

// Build geodesic network lines + curved Chennai <-> Toronto link on the 3D globe
function buildGlobeNetworkLines(): {
  linePositions: Float32Array;
  arcPositions: Float32Array;
} {
  const rng = createRng(3301);
  const R = 2.09;
  const nodes: Array<[number, number, number]> = [];
  const nodeCount = 72;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i + (rng() - 0.5) * 0.25;
    nodes.push([Math.cos(theta) * r * R, y * R, Math.sin(theta) * r * R]);
  }

  const out: number[] = [];
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      const dx = nodes[i][0] - nodes[j][0];
      const dy = nodes[i][1] - nodes[j][1];
      const dz = nodes[i][2] - nodes[j][2];
      const d = Math.hypot(dx, dy, dz);
      if (d < 1.15) {
        out.push(nodes[i][0], nodes[i][1], nodes[i][2], nodes[j][0], nodes[j][1], nodes[j][2]);
      }
    }
  }

  // Smooth elevated arc between Chennai (13.08N, 80.27E) and Toronto (43.65N, -79.38W)
  const pA = latLonToVec3(13.08, 80.27, 2.1);
  const pB = latLonToVec3(43.65, -79.38, 2.1);
  const segs = 44;
  const arc: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    let x = pA[0] * (1 - t) + pB[0] * t;
    let y = pA[1] * (1 - t) + pB[1] * t;
    let z = pA[2] * (1 - t) + pB[2] * t;
    // Slight northern offset so the arc flows over the top hemisphere gracefully
    y += Math.sin(t * Math.PI) * 1.65;
    const len = Math.hypot(x, y, z) || 1;
    const lift = 2.12 + Math.sin(t * Math.PI) * 0.72;
    x = (x / len) * lift;
    y = (y / len) * lift;
    z = (z / len) * lift;
    arc.push(x, y, z);
  }

  return {
    linePositions: new Float32Array(out),
    arcPositions: new Float32Array(arc),
  };
}

export interface MorphDataset {
  count: number;
  shapes: Record<ShapeId, Float32Array>;
  colors: Float32Array;
  randoms: Float32Array;
  scatterDirs: Float32Array;
  synapses: SynapseData;
  globeLines: Float32Array;
  globeArc: Float32Array;
}

export function generateMorphDataset(count: number, isMobile: boolean): MorphDataset {
  const brain = buildBrain(count);
  const scatter = buildScatter(count, brain.positions, brain.scatterDirs);

  const shapes: Record<ShapeId, Float32Array> = {
    brain: brain.positions,
    scatter,
    "web-design": buildWebDesign(count),
    "web-development": buildCodeBrackets(count),
    "ui-ux-design": buildUiUxLayers(count),
    "cloud-services": buildCloud(count),
    "digital-marketing": buildGrowthChart(count),
    "custom-programming": buildGear(count),
    "pos-retail": buildPosTerminal(count),
    "agentic-ai": buildAgentNetwork(count),
    "ai-automation": buildAutomationFlow(count),
    "ai-ml": buildNeuralCore(count),
    stream: buildStream(count),
    globe: buildGlobe(count),
    logo: buildLogoD(count),
  };

  const synapses = buildBrainSynapses(
    brain.positions,
    brain.scatterDirs,
    count,
    isMobile ? 220 : 440
  );
  const globeNet = buildGlobeNetworkLines();

  return {
    count,
    shapes,
    colors: brain.colors,
    randoms: brain.randoms,
    scatterDirs: brain.scatterDirs,
    synapses,
    globeLines: globeNet.linePositions,
    globeArc: globeNet.arcPositions,
  };
}
