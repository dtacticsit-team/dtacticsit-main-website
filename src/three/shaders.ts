/**
 * Custom GLSL shaders for "The Digital Brain" GPU particle morphing,
 * curl-noise explosion, cursor repulsion, firing neural synapses,
 * and expanding shockwave ring.
 */

export const particleVertexShader = /* glsl */ `
  attribute vec3 aFromPos;
  attribute vec3 aToPos;
  attribute vec3 aScatterDir;
  attribute vec3 aColor;
  attribute vec4 aRandom; // x: delay, y: size, z: phase, w: speed

  uniform float uTime;
  uniform float uAssemble;      // 0 (edges) -> 1 (formed brain)
  uniform float uMorphProgress; // 0 (aFromPos) -> 1 (aToPos)
  uniform float uExplosion;     // 0 (intact) -> 1 (exploded nebula)
  uniform float uPreFlash;      // 0..1 pre-explosion glow tension
  uniform float uStreamFlow;    // 0..1 horizontal flow wave for stream chapter
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform float uOpacity;
  uniform vec3 uMouseWorld;     // 3D pointer position in local group space
  uniform float uMouseActive;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vBlur;

  // Lightweight trigonometric curl-like turbulence for smooth organic 60fps scatter
  vec3 curlOffset(vec3 p, float t) {
    float x = sin(p.y * 1.35 + t * 0.9) + cos(p.z * 1.15 - t * 0.7);
    float y = sin(p.z * 1.28 + t * 0.8) + cos(p.x * 1.22 - t * 0.65);
    float z = sin(p.x * 1.32 - t * 0.75) + cos(p.y * 1.18 + t * 0.85);
    return vec3(x, y, z) * 0.5;
  }

  float easeOutCubic(float t) {
    float f = 1.0 - clamp(t, 0.0, 1.0);
    return 1.0 - f * f * f;
  }

  float easeInOutCubic(float t) {
    float c = clamp(t, 0.0, 1.0);
    if (c < 0.5) return 4.0 * c * c * c;
    float k = -2.0 * c + 2.0;
    return 1.0 - (k * k * k) * 0.5;
  }

  void main() {
    float delay = aRandom.x;
    float sizeRand = aRandom.y;
    float phase = aRandom.z;
    float speed = aRandom.w;

    // 1. Per-particle staggered morph between aFromPos and aToPos
    float localMorph = clamp((uMorphProgress - delay * 0.22) / 0.78, 0.0, 1.0);
    float easedMorph = easeInOutCubic(localMorph);
    vec3 pos = mix(aFromPos, aToPos, easedMorph);

    // Subtle swirling arc during active morph transitions so shapes feel alive
    float morphArc = sin(easedMorph * 3.14159265) * step(0.001, uMorphProgress) * step(uMorphProgress, 0.999);
    pos += curlOffset(aFromPos * 0.7, uTime * 0.6 + phase) * morphArc * 0.55;

    // 2. Horizontal flowing wave motion during the Solutions stream chapter
    if (uStreamFlow > 0.001) {
      float flowX = mod(pos.x + 8.25 + uTime * (0.85 + speed * 0.45), 16.5) - 8.25;
      float flowY = pos.y + sin(flowX * 0.65 + uTime * 1.2 + phase) * 0.24;
      pos = mix(pos, vec3(flowX, flowY, pos.z), uStreamFlow);
    }

    // 3. Gentle breathing pulse & organic micro-drift when assembled
    float breath = 1.0 + sin(uTime * 1.55 + phase * 0.25) * 0.022 * (1.0 - uExplosion);
    pos *= breath;

    // Pre-explosion subtle inward tension vibration
    if (uPreFlash > 0.001) {
      pos *= 1.0 - uPreFlash * 0.08;
      pos += curlOffset(pos * 2.5, uTime * 5.0 + phase) * uPreFlash * 0.065;
    }

    // Gentle orbital drift on settled particles
    pos += vec3(
      sin(uTime * speed * 0.9 + phase),
      cos(uTime * speed * 0.8 + phase * 1.3),
      sin(uTime * speed * 0.7 - phase * 0.9)
    ) * (0.028 + uExplosion * 0.26);

    // 4. Scroll-scrubbed Brain Explosion with per-particle delay and curl-noise turbulence
    float expLocal = clamp((uExplosion - delay * 0.24) / 0.76, 0.0, 1.0);
    float expEased = easeOutCubic(expLocal);
    if (expEased > 0.0001) {
      vec3 curl = curlOffset(pos * 0.55 + aScatterDir * 0.14, uTime * 0.45 + phase);
      pos += aScatterDir * expEased + curl * (expEased * 1.15);
      // Slight spiral twist around Y axis during scatter
      float twist = expEased * 0.48 * (delay - 0.5);
      float ct = cos(twist);
      float st = sin(twist);
      pos.xz = mat2(ct, -st, st, ct) * pos.xz;
    }

    // 5. Intro loader assembly: particles stream in from viewport edges into the brain
    if (uAssemble < 0.999) {
      float aLocal = clamp((uAssemble - delay * 0.28) / 0.72, 0.0, 1.0);
      float aEased = easeOutCubic(aLocal);
      vec3 edgePos = aScatterDir * 1.65 + curlOffset(aScatterDir * 0.2, phase) * 1.8;
      pos = mix(edgePos, pos, aEased);
    }

    // 6. Subtle cursor repulsion near pointer
    if (uMouseActive > 0.001) {
      vec3 toParticle = pos - uMouseWorld;
      float dist = length(toParticle.xy);
      float radius = 1.45;
      if (dist < radius) {
        float force = (1.0 - dist / radius);
        force = force * force * 0.52 * uMouseActive;
        vec3 dir = normalize(vec3(toParticle.xy, toParticle.z * 0.35 + 0.001));
        pos += dir * force;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depth = max(0.8, -mvPosition.z);

    // Depth-of-field blur factor (especially cinematic during explosion!)
    float focalDist = 6.9;
    float dof = clamp(abs(depth - focalDist) / 5.5, 0.0, 1.0);
    vBlur = clamp(dof * (0.28 + uExplosion * 0.58), 0.0, 0.88);

    // Twinkle & flash boost
    float twinkle = 0.84 + 0.22 * sin(uTime * (1.8 + speed) + phase * 3.0);
    float flash = uPreFlash * 0.55 + sin(expLocal * 3.14159265) * 0.35;

    vColor = aColor * (twinkle + flash) + vec3(0.18, 0.22, 0.32) * (uPreFlash * 0.45);
    float fadeFar = clamp(1.25 - depth * 0.06, 0.18, 1.0);
    vAlpha = uOpacity * fadeFar * (0.76 - vBlur * 0.32) * clamp(uAssemble * 1.8, 0.05, 1.0);

    float pointSize = (20.0 * sizeRand * uSizeScale * (1.0 + vBlur * 1.35 + uPreFlash * 0.22)) * uPixelRatio / depth;
    gl_PointSize = clamp(pointSize, 1.1, 38.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBlur;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv) * 2.0;
    if (dist > 1.0) discard;

    // Sharp glowing core when in focus, soft bokeh disc when depth-blurred
    float coreSharpness = mix(0.28, 0.85, vBlur);
    float core = 1.0 - smoothstep(0.0, coreSharpness, dist);
    float halo = pow(max(0.0001, 1.0 - dist), mix(2.4, 1.6, vBlur));

    float strength = mix(halo * 0.82 + core * 0.55, halo * 0.72, vBlur);
    vec3 finalColor = vColor + vec3(0.35) * core * (1.0 - vBlur * 0.7);

    gl_FragColor = vec4(finalColor, strength * vAlpha);
  }
`;

export const synapseVertexShader = /* glsl */ `
  attribute vec3 aScatterDir;
  attribute float aLineUv;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uExplosion;
  uniform float uAssemble;
  uniform float uPreFlash;

  varying float vUv;
  varying float vPhase;
  varying vec3 vColor;
  varying float vFade;

  void main() {
    vUv = aLineUv;
    vPhase = aPhase;
    vColor = aColor;

    vec3 pos = position;
    float breath = 1.0 + sin(uTime * 1.55) * 0.022 * (1.0 - uExplosion);
    pos *= breath;

    if (uPreFlash > 0.001) {
      pos *= 1.0 - uPreFlash * 0.08;
    }

    if (uExplosion > 0.001) {
      float inv = 1.0 - clamp(uExplosion, 0.0, 1.0);
      float e = 1.0 - inv * inv * inv;
      pos += aScatterDir * e * 0.65;
    }

    float assembleFade = smoothstep(0.45, 1.0, uAssemble);
    float expFade = 1.0 - smoothstep(0.08, 0.48, uExplosion);
    vFade = assembleFade * expFade;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const synapseFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uPreFlash;

  varying float vUv;
  varying float vPhase;
  varying vec3 vColor;
  varying float vFade;

  void main() {
    // Travelling neural impulse along segment (safe square, no negative pow on Metal/iOS)
    float cycle = fract(uTime * 0.55 + vPhase * 0.37);
    float dPulse = (vUv - cycle * 1.4 + 0.2) * 5.2;
    float pulse = exp(-(dPulse * dPulse));
    float baseLine = 0.08 + uPreFlash * 0.38;
    float alpha = (baseLine + pulse * (0.78 + uPreFlash * 0.9)) * uIntensity * vFade;

    if (alpha < 0.01) discard;
    vec3 col = vColor * (1.0 + pulse * 0.75 + uPreFlash * 0.9);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
`;

export const shockwaveVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const shockwaveFragmentShader = /* glsl */ `
  uniform float uProgress; // 0..1
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float r = length(centered);
    float angle = atan(centered.y, centered.x);

    float ringRadius = 0.18 + uProgress * 0.76;
    float thickness = mix(0.08, 0.028, uProgress);
    float dr = (r - ringRadius) / thickness;
    float ring = exp(-(dr * dr));
    float di = r / (ringRadius * 0.95 + 0.05);
    float innerGlow = exp(-(di * di)) * (1.0 - uProgress) * 0.28;

    // Subtle 5-brand-color sweep around the shockwave ring
    float t = fract((angle + 3.14159265) / 6.2831853 + uTime * 0.08);
    vec3 cyan = vec3(0.082, 0.608, 0.796);
    vec3 burgundy = vec3(0.76, 0.14, 0.38);
    vec3 orange = vec3(0.949, 0.604, 0.086);
    vec3 lime = vec3(0.510, 0.725, 0.137);
    vec3 col = t < 0.33
      ? mix(cyan, burgundy, t / 0.33)
      : t < 0.66
      ? mix(burgundy, orange, (t - 0.33) / 0.33)
      : mix(orange, lime, (t - 0.66) / 0.34);

    float env = sin(clamp(uProgress, 0.0, 1.0) * 3.14159265);
    float alpha = (ring * 0.78 + innerGlow) * env * step(0.005, uProgress) * step(uProgress, 0.995);

    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col + vec3(0.25) * ring, alpha);
  }
`;
