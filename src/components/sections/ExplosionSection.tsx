import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_CONTENT } from "@/data/companyData";
import { brainSceneState } from "@/three/sceneState";

gsap.registerPlugin(ScrollTrigger);

export function ExplosionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chargeTextRef = useRef<HTMLDivElement>(null);
  const revealTextRef = useRef<HTMLDivElement>(null);
  const flashOverlayRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 0.25,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;

          brainSceneState.fromShape = "brain";
          brainSceneState.toShape = "brain";
          brainSceneState.morphProgress = 0;
          brainSceneState.offsetX = 0;
          brainSceneState.offsetY = 0;
          brainSceneState.frontBias = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.opacity = 1;

          // Phase 1 (0 -> 0.24): Synapses charge & flash bright before burst
          const charge = p < 0.24 ? clamp01(p / 0.24) : clamp01(1 - (p - 0.24) / 0.14);
          brainSceneState.preFlash = charge;
          brainSceneState.synapseIntensity = p < 0.35 ? 1.1 + charge * 1.1 : clamp01(1 - (p - 0.35) / 0.25);

          // Phase 2 (0.22 -> 0.72): Full particle explosion with curl-noise turbulence
          const exp = clamp01((p - 0.22) / 0.5);
          brainSceneState.explosion = exp;
          brainSceneState.scale = 1.13 + exp * 0.12;
          brainSceneState.autoSpin = 0.22 + exp * 0.12;

          // Shockwave ring expands across viewport between 0.22 and 0.62
          const sw = p >= 0.2 && p <= 0.66 ? clamp01((p - 0.2) / 0.46) : 0;
          brainSceneState.shockwave = sw;

          // Brief bloom & chromatic aberration peak right at explosion ignition
          const burstPeak = Math.exp(-Math.pow((p - 0.28) / 0.11, 2));
          brainSceneState.bloomBoost = burstPeak;
          brainSceneState.chromaticAmount = burstPeak * 0.95;

          // Subtle radial CSS flash reinforcing the ignition even on mobile without post-processing
          if (flashOverlayRef.current) {
            flashOverlayRef.current.style.opacity = String((burstPeak * 0.36).toFixed(3));
          }

          // Pre-burst subtle prompt fades out on ignition
          if (chargeTextRef.current) {
            const cAlpha = clamp01(1 - (p - 0.1) / 0.16);
            chargeTextRef.current.style.opacity = String(cAlpha.toFixed(3));
            chargeTextRef.current.style.transform = `translate3d(0, ${(-p * 28).toFixed(1)}px, 0) scale(${(1 + p * 0.08).toFixed(3)})`;
          }

          // Phase 3 (0.44 -> 0.85): About intro text reveals cleanly from inside the scattered nebula
          if (revealTextRef.current) {
            const rIn = clamp01((p - 0.42) / 0.28);
            const eased = 1 - Math.pow(1 - rIn, 3);
            revealTextRef.current.style.opacity = String(eased.toFixed(3));
            revealTextRef.current.style.transform = `translate3d(0, ${((1 - eased) * 44).toFixed(1)}px, 0) scale(${(0.94 + eased * 0.06).toFixed(3)})`;
            revealTextRef.current.style.filter = `blur(${((1 - eased) * 8).toFixed(1)}px)`;
          }
        },
        onLeave: () => {
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.bloomBoost = 0;
          brainSceneState.chromaticAmount = 0;
        },
        onLeaveBack: () => {
          brainSceneState.explosion = 0;
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.bloomBoost = 0;
          brainSceneState.chromaticAmount = 0;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <section
        id="chapter-explosion"
        aria-label="About Introduction"
        className="relative z-10 py-24 sm:py-32"
      >
        <div className="container-editorial text-center max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC] mb-4">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
            {ABOUT_CONTENT.homeHeading}
          </h2>
          <p className="mt-6 text-base sm:text-xl text-white/82 leading-relaxed">
            {ABOUT_CONTENT.homeSummary}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="chapter-explosion"
      ref={sectionRef}
      aria-label="The Digital Brain Expands"
      className="relative z-10 h-[100svh] w-full flex items-center justify-center overflow-hidden"
    >
      {/* Brief subtle ignition flash synchronized with shockwave */}
      <div
        ref={flashOverlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.55) 0%, rgba(21,155,203,0.32) 30%, rgba(161,15,72,0.18) 58%, transparent 80%)",
        }}
      />

      {/* Pre-explosion minimal caption */}
      <div
        ref={chargeTextRef}
        className="pointer-events-none absolute inset-x-0 bottom-14 flex flex-col items-center text-center px-6"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6C51B]">
          The Digital Brain &middot; Keep Scrolling
        </span>
      </div>

      {/* About text emerging cleanly from inside the scattered particle nebula */}
      <div
        ref={revealTextRef}
        style={{ opacity: 0 }}
        className="relative z-10 container-editorial text-center max-w-3xl"
      >
        <div className="inline-flex flex-col items-center rounded-3xl bg-[#101A45]/45 backdrop-blur-md border border-white/10 px-6 py-10 sm:px-12 sm:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#47C1EC] mb-4">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.1] tracking-[-0.02em]">
            {ABOUT_CONTENT.homeHeading}
          </h2>
          <p className="mt-6 text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl">
            {ABOUT_CONTENT.homeSummary}
          </p>
        </div>
      </div>
    </section>
  );
}
