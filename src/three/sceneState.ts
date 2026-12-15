import type { ShapeId } from "@/data/companyData";

export interface BrainSceneState {
  fromShape: ShapeId;
  toShape: ShapeId;
  morphProgress: number;
  explosion: number;
  preFlash: number;
  shockwave: number;
  synapseIntensity: number;
  globeLinesOpacity: number;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  scale: number;
  autoSpin: number;
  frontBias: number;
  opacity: number;
  bloomBoost: number;
  chromaticAmount: number;
  streamFlow: number;
  mouseX: number;
  mouseY: number;
  isReady: boolean;
  isPaused: boolean;
}

/**
 * Shared mutable state store updated directly by GSAP ScrollTrigger and route effects
 * so Three.js useFrame reads live uniforms with zero React re-renders per scroll frame.
 */
export const brainSceneState: BrainSceneState = {
  fromShape: "brain",
  toShape: "brain",
  morphProgress: 0,
  explosion: 0,
  preFlash: 0,
  shockwave: 0,
  synapseIntensity: 1,
  globeLinesOpacity: 0,
  offsetX: 1.85,
  offsetY: 0,
  offsetZ: 0,
  scale: 1.04,
  autoSpin: 0.22,
  frontBias: 0,
  opacity: 1,
  bloomBoost: 0,
  chromaticAmount: 0,
  streamFlow: 0,
  mouseX: 0,
  mouseY: 0,
  isReady: false,
  isPaused: false,
};

export function setScenePreset(
  shape: ShapeId,
  options?: Partial<Omit<BrainSceneState, "fromShape" | "toShape" | "morphProgress" | "isReady">>
): void {
  const current =
    brainSceneState.morphProgress > 0.5 ? brainSceneState.toShape : brainSceneState.fromShape;
  if (current !== shape) {
    brainSceneState.fromShape = current;
    brainSceneState.toShape = shape;
    brainSceneState.morphProgress = 1;
  } else {
    brainSceneState.fromShape = shape;
    brainSceneState.toShape = shape;
    brainSceneState.morphProgress = 0;
  }

  brainSceneState.explosion = options?.explosion ?? 0;
  brainSceneState.preFlash = options?.preFlash ?? 0;
  brainSceneState.shockwave = options?.shockwave ?? 0;
  brainSceneState.synapseIntensity =
    options?.synapseIntensity ?? (shape === "brain" ? 0.95 : 0);
  brainSceneState.globeLinesOpacity =
    options?.globeLinesOpacity ?? (shape === "globe" ? 0.85 : 0);
  brainSceneState.offsetX = options?.offsetX ?? 1.85;
  brainSceneState.offsetY = options?.offsetY ?? 0;
  brainSceneState.offsetZ = options?.offsetZ ?? 0;
  brainSceneState.scale = options?.scale ?? 1.0;
  brainSceneState.autoSpin = options?.autoSpin ?? 0.22;
  brainSceneState.frontBias = options?.frontBias ?? (shape === "brain" || shape === "globe" ? 0 : 0.85);
  brainSceneState.opacity = options?.opacity ?? 1;
  brainSceneState.bloomBoost = options?.bloomBoost ?? 0;
  brainSceneState.chromaticAmount = options?.chromaticAmount ?? 0;
  brainSceneState.streamFlow = options?.streamFlow ?? (shape === "stream" ? 1 : 0);
}
