import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ShapeId } from "@/data/companyData";
import { generateMorphDataset, latLonToVec3 } from "@/three/morphTargets";
import { brainSceneState } from "@/three/sceneState";
import {
  particleFragmentShader,
  particleVertexShader,
  shockwaveFragmentShader,
  shockwaveVertexShader,
  synapseFragmentShader,
  synapseVertexShader,
} from "@/three/shaders";

interface ParticleBrainProps {
  particleCount: number;
  isMobile: boolean;
  onFirstFrame?: () => void;
}

export function ParticleBrain({ particleCount, isMobile, onFirstFrame }: ParticleBrainProps) {
  const { gl, size, camera } = useThree();
  const rootGroupRef = useRef<THREE.Group>(null);
  const shockwaveMeshRef = useRef<THREE.Mesh>(null);
  const globeGroupRef = useRef<THREE.Group>(null);
  const globeLineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const globeArcMatRef = useRef<THREE.LineBasicMaterial>(null);
  const beaconMatARef = useRef<THREE.MeshBasicMaterial>(null);
  const beaconMatBRef = useRef<THREE.MeshBasicMaterial>(null);

  const activeFromRef = useRef<ShapeId>("brain");
  const activeToRef = useRef<ShapeId>("brain");
  const currentMorphRef = useRef(0);
  const assembleRef = useRef(0);
  const spinAngleRef = useRef(0);
  const frameCountRef = useRef(0);
  const reportedReadyRef = useRef(false);
  const smoothMouseRef = useRef({ x: 0, y: 0, active: 0 });
  const tempVec = useMemo(() => new THREE.Vector3(), []);
  const worldHitVec = useMemo(() => new THREE.Vector3(), []);

  // Build all procedural morph targets & synapse networks once
  const dataset = useMemo(
    () => generateMorphDataset(particleCount, isMobile),
    [particleCount, isMobile]
  );

  // Main GPU particle geometry (only 6 vertex attributes — well under WebGL 16 limit)
  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const basePos = new Float32Array(dataset.shapes.brain);
    const fromArr = new Float32Array(dataset.shapes.brain);
    const toArr = new Float32Array(dataset.shapes.brain);

    geo.setAttribute("position", new THREE.BufferAttribute(basePos, 3));
    geo.setAttribute("aFromPos", new THREE.BufferAttribute(fromArr, 3));
    geo.setAttribute("aToPos", new THREE.BufferAttribute(toArr, 3));
    geo.setAttribute("aScatterDir", new THREE.BufferAttribute(dataset.scatterDirs, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(dataset.colors, 3));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(dataset.randoms, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 22);
    return geo;
  }, [dataset]);

  const particleMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAssemble: { value: 0 },
        uMorphProgress: { value: 0 },
        uExplosion: { value: 0 },
        uPreFlash: { value: 0 },
        uStreamFlow: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
        uSizeScale: { value: isMobile ? 1.32 : 1.02 },
        uOpacity: { value: 1 },
        uMouseWorld: { value: new THREE.Vector3(99, 99, 99) },
        uMouseActive: { value: 0 },
      },
    });
  }, [isMobile]);

  // Animated firing neural synapses
  const synapseGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(dataset.synapses.positions, 3));
    geo.setAttribute("aScatterDir", new THREE.BufferAttribute(dataset.synapses.scatterDirs, 3));
    geo.setAttribute("aLineUv", new THREE.BufferAttribute(dataset.synapses.lineUvs, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(dataset.synapses.phases, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(dataset.synapses.colors, 3));
    return geo;
  }, [dataset]);

  const synapseMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: synapseVertexShader,
      fragmentShader: synapseFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uExplosion: { value: 0 },
        uAssemble: { value: 0 },
        uPreFlash: { value: 0 },
        uIntensity: { value: 1 },
      },
    });
  }, []);

  // Expanding shockwave ring for the Brain Explosion chapter
  const shockwaveMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: shockwaveVertexShader,
      fragmentShader: shockwaveFragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
      },
    });
  }, []);

  // Geodesic network wireframe + Chennai <-> Toronto glowing link arc for the Globe chapter
  const globeLineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(dataset.globeLines, 3));
    return geo;
  }, [dataset]);

  const globeArcObject = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(dataset.globeArc, 3));
    const mat = new THREE.LineBasicMaterial({
      color: "#F29A16",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return { line: new THREE.Line(geo, mat), geo, mat };
  }, [dataset]);

  const chennaiPos = useMemo(() => latLonToVec3(13.08, 80.27, 2.13), []);
  const torontoPos = useMemo(() => latLonToVec3(43.65, -79.38, 2.13), []);

  useEffect(() => {
    globeArcMatRef.current = globeArcObject.mat;
  }, [globeArcObject]);

  // Update DPR uniform when renderer pixel ratio changes
  useEffect(() => {
    particleMat.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 1.5);
  }, [gl, particleMat, size]);

  // Clean GPU resource disposal on unmount
  useEffect(() => {
    return () => {
      particleGeo.dispose();
      particleMat.dispose();
      synapseGeo.dispose();
      synapseMat.dispose();
      shockwaveMat.dispose();
      globeLineGeo.dispose();
      globeArcObject.geo.dispose();
      globeArcObject.mat.dispose();
    };
  }, [particleGeo, particleMat, synapseGeo, synapseMat, shockwaveMat, globeLineGeo, globeArcObject]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (brainSceneState.isPaused) return;

    const elapsed = state.clock.elapsedTime;

    // 1. Intro assembly animation (max ~1.25s from screen edges into 3D brain)
    if (assembleRef.current < 1) {
      assembleRef.current = Math.min(1, assembleRef.current + dt / 1.2);
    }

    // 2. Swap active GPU morph target buffers ONLY when shape pair changes (zero per-frame CPU loop)
    const desiredFrom = brainSceneState.fromShape;
    const desiredTo = brainSceneState.toShape;
    const desiredProgress = brainSceneState.morphProgress;

    if (desiredFrom !== activeFromRef.current || desiredTo !== activeToRef.current) {
      const fromAttr = particleGeo.getAttribute("aFromPos") as THREE.BufferAttribute;
      const toAttr = particleGeo.getAttribute("aToPos") as THREE.BufferAttribute;

      const isPresetJump =
        desiredProgress >= 0.99 &&
        desiredFrom !== desiredTo &&
        (activeToRef.current === desiredFrom || activeFromRef.current === desiredFrom);

      fromAttr.set(dataset.shapes[desiredFrom]);
      fromAttr.needsUpdate = true;
      toAttr.set(dataset.shapes[desiredTo]);
      toAttr.needsUpdate = true;

      activeFromRef.current = desiredFrom;
      activeToRef.current = desiredTo;

      if (isPresetJump) {
        currentMorphRef.current = 0;
      } else {
        currentMorphRef.current = desiredProgress;
      }
    }

    const lerpSpeed = 1 - Math.exp(-dt * 8.5);
    currentMorphRef.current += (desiredProgress - currentMorphRef.current) * lerpSpeed;

    // 3. Smooth pointer tilt & local cursor repulsion
    const sm = smoothMouseRef.current;
    const targetActive = isMobile ? 0 : 1;
    sm.x += (brainSceneState.mouseX - sm.x) * (1 - Math.exp(-dt * 6));
    sm.y += (brainSceneState.mouseY - sm.y) * (1 - Math.exp(-dt * 6));
    const pointerMoved = Math.abs(brainSceneState.mouseX) + Math.abs(brainSceneState.mouseY) > 0.005;
    sm.active += ((pointerMoved ? targetActive : 0) - sm.active) * (1 - Math.exp(-dt * 4));

    // 4. Responsive positioning & gentle scale/rotation damping
    const isNarrow = size.width < 1024;
    const targetX = isNarrow ? 0 : brainSceneState.offsetX;
    const targetY = isNarrow && brainSceneState.offsetX > 0.8 ? 0.35 : brainSceneState.offsetY;
    const targetZ = brainSceneState.offsetZ;
    const targetScale = brainSceneState.scale * (isNarrow ? 0.72 : size.width < 1280 ? 0.88 : 1);

    const group = rootGroupRef.current;
    if (group) {
      const posDamp = 1 - Math.exp(-dt * 6.5);
      group.position.x += (targetX - group.position.x) * posDamp;
      group.position.y += (targetY - group.position.y) * posDamp;
      group.position.z += (targetZ - group.position.z) * posDamp;
      const nextScale = group.scale.x + (targetScale - group.scale.x) * posDamp;
      group.scale.setScalar(nextScale);

      // Blend continuous rotation (for Brain & Globe) with readable front-facing sway (for 3D service icons & D mark)
      spinAngleRef.current += dt * brainSceneState.autoSpin;
      const frontSwayY = Math.sin(elapsed * 0.55) * 0.36;
      const desiredRotY =
        THREE.MathUtils.lerp(spinAngleRef.current, frontSwayY, brainSceneState.frontBias) +
        sm.x * 0.28;
      const desiredRotX = -sm.y * 0.18 + Math.sin(elapsed * 0.38) * 0.04;

      // Wrap rotation delta gently to avoid sudden spinning when transitioning from spin -> frontBias
      if (brainSceneState.frontBias > 0.65) {
        group.rotation.y += (frontSwayY + sm.x * 0.28 - group.rotation.y) * (1 - Math.exp(-dt * 4.5));
        spinAngleRef.current = group.rotation.y;
      } else {
        group.rotation.y += (desiredRotY - group.rotation.y) * (1 - Math.exp(-dt * 4.5));
      }
      group.rotation.x += (desiredRotX - group.rotation.x) * (1 - Math.exp(-dt * 5.0));

      // Project cursor onto z = group.position.z plane in local group space (zero allocations)
      tempVec.set(sm.x, sm.y, 0.5).unproject(camera).sub(camera.position).normalize();
      const distance = (group.position.z - camera.position.z) / (tempVec.z || -1);
      worldHitVec.copy(camera.position).addScaledVector(tempVec, distance);
      group.worldToLocal(worldHitVec);
      particleMat.uniforms.uMouseWorld.value.copy(worldHitVec);
    }

    // 5. Update shader uniforms smoothly (zero allocations)
    const u = particleMat.uniforms;
    const damp = 1 - Math.exp(-dt * 10);
    u.uTime.value = elapsed;
    u.uAssemble.value = assembleRef.current;
    u.uMorphProgress.value = currentMorphRef.current;
    u.uExplosion.value += (brainSceneState.explosion - u.uExplosion.value) * damp;
    u.uPreFlash.value += (brainSceneState.preFlash - u.uPreFlash.value) * damp;
    u.uStreamFlow.value += (brainSceneState.streamFlow - u.uStreamFlow.value) * damp;
    u.uOpacity.value += (brainSceneState.opacity - u.uOpacity.value) * (1 - Math.exp(-dt * 7));
    u.uMouseActive.value = sm.active * (1 - u.uExplosion.value * 0.7);

    // Synapse uniforms
    const su = synapseMat.uniforms;
    su.uTime.value = elapsed;
    su.uAssemble.value = assembleRef.current;
    su.uExplosion.value = u.uExplosion.value;
    su.uPreFlash.value = u.uPreFlash.value;
    su.uIntensity.value +=
      (brainSceneState.synapseIntensity * brainSceneState.opacity - su.uIntensity.value) * damp;

    // Shockwave ring
    const sw = brainSceneState.shockwave;
    shockwaveMat.uniforms.uProgress.value = sw;
    shockwaveMat.uniforms.uTime.value = elapsed;
    if (shockwaveMeshRef.current) {
      shockwaveMeshRef.current.visible = sw > 0.005 && sw < 0.995;
      shockwaveMeshRef.current.quaternion.copy(camera.quaternion);
      const swScale = 3.2 + sw * 9.5;
      shockwaveMeshRef.current.scale.set(swScale, swScale, 1);
    }

    // Globe geodesic connecting lines + Chennai / Toronto beacons
    const targetGlobeAlpha = brainSceneState.globeLinesOpacity * brainSceneState.opacity;
    if (globeGroupRef.current) {
      globeGroupRef.current.visible = targetGlobeAlpha > 0.01;
    }
    if (globeLineMatRef.current) {
      globeLineMatRef.current.opacity +=
        (targetGlobeAlpha * 0.24 - globeLineMatRef.current.opacity) * damp;
    }
    if (globeArcMatRef.current) {
      globeArcMatRef.current.opacity +=
        (targetGlobeAlpha * 0.88 - globeArcMatRef.current.opacity) * damp;
    }
    const pulse = 0.72 + 0.28 * Math.sin(elapsed * 3.8);
    if (beaconMatARef.current) {
      beaconMatARef.current.opacity = targetGlobeAlpha * pulse;
    }
    if (beaconMatBRef.current) {
      beaconMatBRef.current.opacity = targetGlobeAlpha * pulse;
    }

    // Notify host after 2 compiled frames so the static poster crossfades smoothly out
    frameCountRef.current += 1;
    if (!reportedReadyRef.current && frameCountRef.current >= 2) {
      reportedReadyRef.current = true;
      brainSceneState.isReady = true;
      onFirstFrame?.();
    }
  });

  return (
    <>
      <group ref={rootGroupRef} position={[1.85, 0, 0]}>
        <points geometry={particleGeo} material={particleMat} frustumCulled={false} />
        <lineSegments geometry={synapseGeo} material={synapseMat} frustumCulled={false} />

        {/* Geodesic network + Chennai <-> Toronto beacon arc (visible on Globe chapter) */}
        <group ref={globeGroupRef} visible={false}>
          <lineSegments geometry={globeLineGeo}>
            <lineBasicMaterial
              ref={globeLineMatRef}
              color="#159BCB"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </lineSegments>
          <primitive object={globeArcObject.line} />
          <mesh position={chennaiPos}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshBasicMaterial
              ref={beaconMatARef}
              color="#159BCB"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={torontoPos}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshBasicMaterial
              ref={beaconMatBRef}
              color="#F29A16"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      {/* Camera-facing shockwave ring during the Brain Explosion transition */}
      <mesh ref={shockwaveMeshRef} material={shockwaveMat} visible={false} frustumCulled={false}>
        <planeGeometry args={[1, 1]} />
      </mesh>
    </>
  );
}
