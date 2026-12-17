import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_CONTENT, COMPANY_STATS } from "@/data/companyData";
import { brainSceneState } from "@/three/sceneState";
import { LineReveal, WordReveal } from "@/components/ui/TextReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          brainSceneState.fromShape = "brain";
          brainSceneState.toShape = "brain";
          brainSceneState.morphProgress = 0;
          brainSceneState.explosion = 0.94;
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.frontBias = 0;
          brainSceneState.offsetX = 0;
          brainSceneState.opacity = 0.72;
          brainSceneState.autoSpin = 0.08;
        },
        onEnterBack: () => {
          brainSceneState.fromShape = "brain";
          brainSceneState.toShape = "brain";
          brainSceneState.morphProgress = 0;
          brainSceneState.explosion = 0.94;
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.frontBias = 0;
          brainSceneState.offsetX = 0;
          brainSceneState.opacity = 0.72;
          brainSceneState.autoSpin = 0.08;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="chapter-about"
      ref={sectionRef}
      aria-label="About DTactics IT"
      className="relative z-20"
    >
      {/* Smooth Navy -> White transition where scattered particles dissolve into editorial white */}
      <div
        aria-hidden="true"
        className="h-28 sm:h-40 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,26,69,0) 0%, rgba(16,26,69,0.22) 22%, rgba(255,255,255,0.82) 72%, #FFFFFF 100%)",
        }}
      />

      {/* Crisp white content surface: burgundy headings, navy body text, cyan CTAs */}
      <div className="relative bg-white text-[#101A45] overflow-hidden">
        <div
          aria-hidden="true"
          className="mesh-glow-light pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 container-editorial py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Story Copy */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-4">
                <span className="h-px w-8 bg-[#0D789E]" aria-hidden="true" />
                {ABOUT_CONTENT.storyEyebrow} &middot; Scattered Intelligence
              </p>

              <WordReveal
                as="h2"
                text={ABOUT_CONTENT.storyHeading}
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#A10F48] leading-[1.12] tracking-[-0.02em]"
              />

              <div className="mt-7 space-y-5 text-base sm:text-[1.06rem] leading-[1.72] text-[#101A45]/84">
                {ABOUT_CONTENT.storyParagraphs.map((paragraph, idx) => (
                  <LineReveal key={idx} delay={0.08 * (idx + 1)}>
                    <p>{paragraph}</p>
                  </LineReveal>
                ))}
              </div>

              <LineReveal delay={0.22} className="mt-9">
                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton to="/about" variant="cyan" size="md">
                    Learn more about us
                    <ArrowRight size={17} aria-hidden="true" />
                  </MagneticButton>
                  <span className="text-xs sm:text-sm font-medium text-[#101A45]/65">
                    Chennai, India &middot; Toronto, Canada &middot; Paris, France
                  </span>
                </div>
              </LineReveal>
            </div>

            {/* 3D Tilt Image Panels with Clip-Path Reveals */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-5 items-end">
              <div className="col-span-12 sm:col-span-8">
                <TiltCard
                  maxTilt={6}
                  glareColor="rgba(21, 155, 203, 0.2)"
                  className="rounded-3xl overflow-hidden shadow-[0_26px_60px_-22px_rgba(16,26,69,0.28)] border border-[#101A45]/10"
                >
                  <div className="relative aspect-[16/11] w-full bg-[#101A45]">
                    <img
                      src="/images/about-engineering.jpg"
                      alt="DTactics IT engineers and designers collaborating in a modern glass studio"
                      width={1248}
                      height={832}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </TiltCard>
              </div>

              <div className="col-span-10 col-start-3 sm:col-span-7 sm:col-start-6 -mt-8 sm:-mt-16 relative z-10">
                <TiltCard
                  maxTilt={7}
                  glareColor="rgba(242, 154, 22, 0.22)"
                  className="rounded-3xl overflow-hidden shadow-[0_24px_54px_-18px_rgba(16,26,69,0.34)] border-4 border-white"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#101A45]">
                    <img
                      src="/images/about-sculpture.jpg"
                      alt="Optical glass prisms refracting DTactics IT brand spectrum representing scalable digital architecture"
                      width={1248}
                      height={832}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </TiltCard>
              </div>
            </div>
          </div>

          {/* Verified Company Statistics Row */}
          <div className="mt-20 pt-12 border-t border-[#101A45]/10">
            <div className="mx-auto grid max-w-xl grid-cols-2 gap-8 text-center sm:gap-10">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label} className="relative pt-5">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 h-[3px] w-12 -translate-x-1/2 rounded-full"
                    style={{ backgroundColor: stat.accentHex }}
                  />
                  <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-[#101A45]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#101A45]/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth White -> Navy transition back into the 3D Services chapter */}
      <div
        aria-hidden="true"
        className="h-24 sm:h-36 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.78) 26%, rgba(16,26,69,0.35) 75%, rgba(16,26,69,0) 100%)",
        }}
      />
    </section>
  );
}
