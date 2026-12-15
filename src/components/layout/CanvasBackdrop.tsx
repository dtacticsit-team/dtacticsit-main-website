import { Suspense, lazy, useEffect, useState } from "react";
import type { DeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const LazyScene = lazy(() => import("@/three/Scene"));

interface CanvasBackdropProps {
  capabilities: DeviceCapabilities;
}

export function CanvasBackdrop({ capabilities }: CanvasBackdropProps) {
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const canRun3D = capabilities.supportsWebGL && !capabilities.prefersReducedMotion;

  // Mount the 3D scene immediately after the first paint while keeping the poster visible.
  useEffect(() => {
    if (!canRun3D) {
      setShouldMount3D(false);
      setSceneReady(false);
      return;
    }

    let cancelled = false;
    let timerId: ReturnType<typeof globalThis.setTimeout> | undefined;
    const mount = () => {
      if (!cancelled) setShouldMount3D(true);
    };

    const rafId = window.requestAnimationFrame(() => {
      timerId = globalThis.setTimeout(mount, 16);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (timerId !== undefined) globalThis.clearTimeout(timerId);
    };
  }, [canRun3D]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#101A45]"
    >
      {/* Subtle animated brand mesh aura */}
      <div className="mesh-glow-dark absolute -inset-12 opacity-90" />

      {/* Lightweight static 3D brain poster for instant paint, reduced-motion, and non-WebGL fallback */}
      <div
        className="absolute inset-0 flex items-center justify-center lg:justify-end transition-opacity duration-700"
        style={{ opacity: sceneReady && canRun3D ? 0 : 1 }}
      >
        <img
          src="/images/brain-poster.jpg"
          alt=""
          width={1280}
          height={720}
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover opacity-65 lg:w-[76%] lg:translate-x-[8%] mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 68% 50%, transparent 18%, rgba(16, 26, 69, 0.72) 68%, #101A45 100%)",
          }}
        />
      </div>

      {/* Persistent shared WebGL Canvas */}
      {canRun3D && shouldMount3D && (
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: sceneReady ? 1 : 0 }}
        >
          <Suspense fallback={null}>
            <LazyScene
              particleCount={capabilities.particleCount}
              dpr={capabilities.dpr}
              isMobile={capabilities.isMobile}
              enablePostProcessing={capabilities.enablePostProcessing}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>
        </div>
      )}

      {/* Subtle atmospheric vignette for clean text contrast over 3D chapters */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 85% at 50% 50%, transparent 52%, rgba(10, 17, 48, 0.52) 100%)",
        }}
      />
    </div>
  );
}
