import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SHOWCASE_SOLUTIONS, WHY_CHOOSE_US } from "@/data/companyData";
import { brainSceneState } from "@/three/sceneState";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { WordReveal } from "@/components/ui/TextReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { CINEMATIC_EASE, fadeUpVariant } from "@/animations/variants";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalShowcaseSectionProps {
  isMobile: boolean;
}

export function HorizontalShowcaseSection({ isMobile }: HorizontalShowcaseSectionProps) {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const usePinned = !isMobile && !shouldReduceMotion;

  useEffect(() => {
    if (!usePinned || !pinWrapperRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;

      const getMaxScroll = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      ScrollTrigger.create({
        trigger: pinWrapperRef.current,
        start: "top top",
        end: () => `+=${Math.max(1400, getMaxScroll() * 1.15)}`,
        pin: true,
        scrub: 0.3,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => {
          brainSceneState.explosion = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.offsetX = 0;
          brainSceneState.offsetY = -0.15;
          brainSceneState.scale = 1.05;
          brainSceneState.frontBias = 1;
          brainSceneState.opacity = 0.85;
        },
        onEnterBack: () => {
          brainSceneState.explosion = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.offsetX = 0;
          brainSceneState.offsetY = -0.15;
          brainSceneState.scale = 1.05;
          brainSceneState.frontBias = 1;
          brainSceneState.opacity = 0.85;
        },
        onUpdate: (self) => {
          const p = self.progress;
          const maxScroll = getMaxScroll();

          // Morph smoothly from ai-ml -> flowing stream during first 14%
          if (p < 0.14) {
            brainSceneState.fromShape = "ai-ml";
            brainSceneState.toShape = "stream";
            brainSceneState.morphProgress = p / 0.14;
            brainSceneState.streamFlow = p / 0.14;
          } else {
            brainSceneState.fromShape = "stream";
            brainSceneState.toShape = "stream";
            brainSceneState.morphProgress = 0;
            brainSceneState.streamFlow = 1;
          }
          brainSceneState.offsetX = 0;
          brainSceneState.offsetY = -0.15;
          brainSceneState.frontBias = 1;
          brainSceneState.opacity = 0.88;

          // Translate horizontal track smoothly
          const x = -maxScroll * p;
          track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, p).toFixed(4)})`;
          }

          // Subtle 3D perspective rotation & depth scale for each floating card
          const vwCenter = window.innerWidth * 0.5;
          for (let i = 0; i < cardRefs.current.length; i++) {
            const el = cardRefs.current[i];
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            const center = rect.left + rect.width * 0.5;
            const norm = Math.max(-1, Math.min(1, (center - vwCenter) / (window.innerWidth * 0.65)));
            const rotY = -norm * 14;
            const scale = 1 - Math.abs(norm) * 0.08;
            el.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          }
        },
        onLeave: () => {
          brainSceneState.streamFlow = 0;
        },
        onLeaveBack: () => {
          brainSceneState.streamFlow = 0;
        },
      });
    }, pinWrapperRef);

    return () => ctx.revert();
  }, [usePinned]);

  return (
    <section
      id="chapter-solutions"
      aria-label="Our Approach and Enterprise Solutions"
      className="relative z-10"
    >
      {/* Part A: Horizontal 3D Showcase over deep navy flowing particle stream */}
      {usePinned ? (
        <div
          ref={pinWrapperRef}
          className="relative h-[100svh] w-full flex flex-col justify-between pt-20 pb-10 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#101A45]/35"
          />

          <div className="relative z-10 container-editorial flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F29A16]">
                Our Approach &amp; Solutions &middot; Horizontal Showcase
              </p>
              <h2 className="font-display text-2xl xl:text-4xl font-extrabold text-white mt-1.5">
                How We Work &amp; Deliver Scale
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-white/55 hidden xl:block">
              Scroll to traverse stream &rarr;
            </p>
          </div>

          {/* Horizontal floating 3D track */}
          <div className="relative z-10 my-auto w-full overflow-visible">
            <div
              ref={trackRef}
              className="flex items-stretch gap-8 pl-[max(2rem,calc((100vw-1320px)/2+3rem))] pr-24 will-change-transform"
            >
              {SHOWCASE_SOLUTIONS.map((card, i) => (
                <article
                  key={card.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="glass-card-dark gradient-border-glow relative shrink-0 w-[410px] xl:w-[460px] rounded-3xl p-8 xl:p-10 flex flex-col justify-between overflow-hidden will-change-transform"
                >
                  {/* Parallax depth background numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none font-display text-[7.5rem] font-extrabold leading-none tracking-tighter absolute -top-3 -right-1 opacity-[0.09]"
                    style={{ color: card.accentHex }}
                  >
                    {card.step}
                  </span>

                  <div className="relative z-10">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: card.accentHex }}
                        aria-hidden="true"
                      />
                      {card.badge}
                    </span>

                    <h3 className="mt-6 font-display text-2xl xl:text-[1.75rem] font-bold text-white leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-sm xl:text-base text-white/80 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-10 pt-5 border-t border-white/10 flex items-center justify-between">
                    <Link
                      to={card.linkTo}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#47C1EC] hover:text-white transition-colors"
                    >
                      {card.linkLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <span className="font-display text-xs font-semibold text-white/45 tabular-nums">
                      {card.step} / 0{SHOWCASE_SOLUTIONS.length}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Horizontal track indicator */}
          <div className="relative z-10 container-editorial">
            <div className="h-[3px] w-full rounded-full bg-white/12 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left brand-gradient-line"
                style={{ transform: "scaleX(0.06)" }}
              />
            </div>
          </div>
        </div>
      ) : (
        /* Touch-friendly horizontal snap carousel on mobile & reduced motion */
        <div className="relative py-20 bg-[#101A45]/75">
          <div className="container-editorial mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F29A16] mb-2">
              Our Approach &amp; Solutions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              How We Work
            </h2>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 pb-4">
            {SHOWCASE_SOLUTIONS.map((card) => (
              <article
                key={card.id}
                className="glass-card-dark gradient-border-glow snap-center shrink-0 w-[84vw] max-w-[360px] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-4xl font-extrabold opacity-85" style={{ color: card.accentHex }}>
                    {card.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/80 leading-relaxed">{card.desc}</p>
                </div>
                <Link
                  to={card.linkTo}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#47C1EC]"
                >
                  {card.linkLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Smooth Navy -> White transition into Why Choose Us */}
      <div
        aria-hidden="true"
        className="h-24 sm:h-32 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,26,69,0) 0%, rgba(255,255,255,0.82) 74%, #FFFFFF 100%)",
        }}
      />

      {/* Part B: Crisp White Editorial Band — "Why DTactics IT" */}
      <div className="relative z-20 bg-white text-[#101A45] overflow-hidden">
        <div
          aria-hidden="true"
          className="mesh-glow-light pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 container-editorial py-16 sm:py-24">
          <div className="max-w-2xl mb-14">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-3">
              <span className="h-px w-8 bg-[#0D789E]" aria-hidden="true" />
              Why DTactics IT
            </p>
            <WordReveal
              as="h2"
              text="Why Choose Us"
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#A10F48] leading-tight tracking-[-0.02em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {WHY_CHOOSE_US.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                variants={fadeUpVariant}
                initial={shouldReduceMotion ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                custom={idx * 0.08}
                transition={{ ease: CINEMATIC_EASE }}
              >
                <TiltCard
                  maxTilt={4.5}
                  glareColor="rgba(21, 155, 203, 0.09)"
                  className="h-full rounded-3xl border border-[#101A45]/10 bg-[#F7F9FC]/90 p-8 lg:p-9 shadow-[0_18px_40px_-26px_rgba(16,26,69,0.2)] transition-colors hover:bg-white hover:border-[#101A45]/18"
                >
                  <div className="flex items-start gap-5">
                    <span
                      className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                      style={{ backgroundColor: pillar.accentHex }}
                    >
                      <BrandIcon name={pillar.iconName} size={24} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101A45]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#101A45]/78 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Smooth White -> Navy transition into Chapter 6: Technology Globe */}
      <div
        aria-hidden="true"
        className="h-24 sm:h-32 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.78) 28%, rgba(16,26,69,0.28) 78%, rgba(16,26,69,0) 100%)",
        }}
      />
    </section>
  );
}
