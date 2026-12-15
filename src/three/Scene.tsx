import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, ChromaticAberration, EffectComposer } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { ParticleBrain } from "@/three/ParticleBrain";
import { brainSceneState } from "@/three/sceneState";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SafeEffectBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

function DesktopPostProcessing() {
  const chromaOffset = useMemo(() => new THREE.Vector2(0, 0), []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const bloomRef = useRef<any>(null);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const k = 1 - Math.exp(-dt * 10);
    const targetChroma = brainSceneState.chromaticAmount * 0.0042;
    chromaOffset.x += (targetChroma - chromaOffset.x) * k;
    chromaOffset.y += (targetChroma * 0.65 - chromaOffset.y) * k;

    if (bloomRef.current && typeof bloomRef.current.intensity === "number") {
      const targetBloom = 0.34 + brainSceneState.bloomBoost * 0.58;
      bloomRef.current.intensity += (targetBloom - bloomRef.current.intensity) * k;
    }
  });

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        ref={bloomRef}
        mipmapBlur
        luminanceThreshold={0.48}
        intensity={0.34}
        radius={0.62}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={chromaOffset}
        radialModulation
        modulationOffset={0.35}
      />
    </EffectComposer>
  );
}

export interface SceneProps {
  particleCount: number;
  dpr: [number, number];
  isMobile: boolean;
  enablePostProcessing: boolean;
  onReady: () => void;
}

export default function Scene({
  particleCount,
  dpr,
  isMobile,
  enablePostProcessing,
  onReady,
}: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tabVisible, setTabVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  // Pause rendering when browser tab is hidden to save battery & GPU
  useEffect(() => {
    const handleVisibility = () => {
      const visible = document.visibilityState === "visible";
      setTabVisible(visible);
      brainSceneState.isPaused = !visible;
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Track normalized pointer coordinates for subtle 3D brain tilt & particle repulsion
  useEffect(() => {
    if (isMobile) return;
    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      brainSceneState.mouseX = (e.clientX / w) * 2 - 1;
      brainSceneState.mouseY = -(e.clientY / h) * 2 + 1;
    };
    const handlePointerLeave = () => {
      brainSceneState.mouseX = 0;
      brainSceneState.mouseY = 0;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [isMobile]);

  if (contextLost) return null;

  return (
    <SafeEffectBoundary fallback={null}>
      <div ref={containerRef} className="w-full h-full">
        <Canvas
          dpr={dpr}
          frameloop={tabVisible ? "always" : "never"}
          camera={{ position: [0, 0, 7.2], fov: 46, near: 0.1, far: 60 }}
          gl={{
            antialias: false,
            alpha: false,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor("#101A45", 1);
            const canvas = gl.domElement;
            canvas.addEventListener("webglcontextlost", (ev) => {
              ev.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <color attach="background" args={["#101A45"]} />
          <ParticleBrain
            particleCount={particleCount}
            isMobile={isMobile}
            onFirstFrame={onReady}
          />
          {enablePostProcessing && (
            <SafeEffectBoundary fallback={null}>
              <DesktopPostProcessing />
            </SafeEffectBoundary>
          )}
        </Canvas>
      </div>
    </SafeEffectBoundary>
  );
}
