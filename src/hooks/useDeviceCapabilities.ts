import { useEffect, useState } from "react";

export type DeviceTier = "desktop" | "mobile" | "low";

export interface DeviceCapabilities {
  tier: DeviceTier;
  particleCount: number;
  dpr: [number, number];
  isMobile: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  enablePostProcessing: boolean;
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

function computeCapabilities(): DeviceCapabilities {
  if (typeof window === "undefined") {
    return {
      tier: "desktop",
      particleCount: 16000,
      dpr: [1, 1.5],
      isMobile: false,
      isTouch: false,
      prefersReducedMotion: false,
      supportsWebGL: true,
      enablePostProcessing: true,
    };
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const width = window.innerWidth;
  const isMobile = width < 768;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const supportsWebGL = checkWebGLSupport();

  let tier: DeviceTier = "desktop";
  let particleCount = 16000;
  let dpr: [number, number] = [1, 1.5];
  let enablePostProcessing = true;

  if (cores <= 2 || memory <= 2 || (isMobile && cores <= 4 && memory <= 4)) {
    tier = "low";
    particleCount = 4000;
    dpr = [1, 1];
    enablePostProcessing = false;
  } else if (isMobile || isTouch || width < 1024 || cores <= 4 || memory <= 4) {
    tier = "mobile";
    particleCount = 8000;
    dpr = [1, 1.35];
    enablePostProcessing = false;
  }

  return {
    tier,
    particleCount,
    dpr,
    isMobile: width < 1024,
    isTouch,
    prefersReducedMotion,
    supportsWebGL,
    enablePostProcessing,
  };
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(computeCapabilities);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleUpdate = () => setCaps(computeCapabilities());

    motionQuery.addEventListener("change", handleUpdate);
    window.addEventListener("resize", handleUpdate, { passive: true });
    return () => {
      motionQuery.removeEventListener("change", handleUpdate);
      window.removeEventListener("resize", handleUpdate);
    };
  }, []);

  return caps;
}
