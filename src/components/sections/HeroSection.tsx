import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_INFO, HERO_SLIDES } from "@/data/companyData";
import { brainSceneState } from "@/three/sceneState";
import { WordReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE } from "@/animations/variants";
import { cn } from "@/utils/cn";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  // Scrub the brain from right-offset hero framing toward center as user leaves Hero
  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onEnter: () => {
          brainSceneState.fromShape = "brain";
          brainSceneState.toShape = "brain";
          brainSceneState.morphProgress = 0;
          brainSceneState.explosion = 0;
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.synapseIntensity = 1;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.frontBias = 0;
          brainSceneState.autoSpin = 0.22;
          brainSceneState.opacity = 1;
        },
        onEnterBack: () => {
          brainSceneState.fromShape = "brain";
          brainSceneState.toShape = "brain";
          brainSceneState.morphProgress = 0;
          brainSceneState.explosion = 0;
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.synapseIntensity = 1;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.frontBias = 0;
          brainSceneState.autoSpin = 0.22;
          brainSceneState.opacity = 1;
        },
        onUpdate: (self) => {
          const p = self.progress;
          brainSceneState.offsetX = 1.85 * (1 - p);
          brainSceneState.offsetY = 0;
          brainSceneState.scale = 1.05 + p * 0.08;
          brainSceneState.synapseIntensity = 1 + p * 0.35;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const current = HERO_SLIDES[activeSlide];

  const handleScrollDown = () => {
    const nextEl = document.getElementById("chapter-explosion");
    nextEl?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="chapter-hero"
      ref={sectionRef}
      aria-label="Hero — The Digital Brain"
      className="relative z-10 min-h-[100svh] flex flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Subtle left-side scrim so hero headline retains high WCAG contrast over 3D particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(16,26,69,0.82) 0%, rgba(16,26,69,0.52) 48%, rgba(16,26,69,0.08) 78%, transparent 100%)",
        }}
      />

      <div className="relative z-10 container-editorial my-auto py-8 lg:py-12">
        <div className="max-w-2xl">
          {/* Single crisp brand/location eyebrow */}
          <p className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#47C1EC] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F29A16]" aria-hidden="true" />
            Chennai &middot; Toronto &middot; Paris &middot; Digital Transformation
          </p>

          {/* LCP HTML H1 headline with word-by-word mask/blur reveal */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={activeSlide === 0 ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
            >
              <WordReveal
                as="h1"
                immediate
                text={current.title}
                highlightWords={["Digital", "Excellence", "Cloud-First", "AI", "Machine"]}
                highlightClassName="text-[#47C1EC]"
                className="font-display text-[2.35rem] sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-white"
              />

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0.85, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.05, ease: CINEMATIC_EASE }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/82"
              >
                {current.subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Two exact CTAs from DTactics IT */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.08, ease: CINEMATIC_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton to="/contact" variant="cyan" size="lg">
              Get Free Consultation
              <ArrowRight size={18} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline-light"
              size="lg"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom row: quiet editorial focus switcher (3 original hero statements) + scroll cue */}
      <div className="relative z-10 container-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
        <div
          role="tablist"
          aria-label="Featured capabilities"
          className="flex flex-wrap items-center gap-2 sm:gap-5"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveSlide(idx)}
                className={cn(
                  "group relative pb-1.5 text-xs font-medium tracking-wide transition-colors",
                  isActive ? "text-white" : "text-white/55 hover:text-white/85"
                )}
              >
                {slide.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-all duration-300",
                    isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                  )}
                  style={{ backgroundColor: slide.accentHex }}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleScrollDown}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/68 hover:text-white transition-colors self-start sm:self-auto"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={14} className="animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
