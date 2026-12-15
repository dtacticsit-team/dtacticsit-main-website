import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, type ServiceItem } from "@/data/companyData";
import { brainSceneState, setScenePreset } from "@/three/sceneState";
import { getLenisInstance } from "@/hooks/useSmoothScroll";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE } from "@/animations/variants";
import { cn } from "@/utils/cn";

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  isMobile: boolean;
}

export function ServicesSection({ isMobile }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndexRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  const usePinned = !isMobile && !shouldReduceMotion;

  // Desktop pinned scroll-driven particle morph across all 10 real services
  useEffect(() => {
    if (!usePinned || !sectionRef.current) return;

    const total = SERVICES.length;
    const segments = total - 1;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=440%",
        pin: true,
        scrub: 0.25,
        anticipatePin: 1,
        onEnter: () => {
          brainSceneState.explosion = 0;
          brainSceneState.preFlash = 0;
          brainSceneState.shockwave = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.offsetX = 2.75;
          brainSceneState.offsetY = -0.05;
          brainSceneState.scale = 0.94;
          brainSceneState.frontBias = 0.92;
          brainSceneState.opacity = 1;
        },
        onEnterBack: () => {
          brainSceneState.explosion = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.offsetX = 2.75;
          brainSceneState.offsetY = -0.05;
          brainSceneState.scale = 0.94;
          brainSceneState.frontBias = 0.92;
          brainSceneState.opacity = 1;
        },
        onUpdate: (self) => {
          const p = self.progress;
          brainSceneState.explosion = 0;
          brainSceneState.synapseIntensity = 0;
          brainSceneState.globeLinesOpacity = 0;
          brainSceneState.streamFlow = 0;
          brainSceneState.offsetX = 2.75;
          brainSceneState.offsetY = -0.05;
          brainSceneState.scale = 0.94;
          brainSceneState.frontBias = 0.92;
          brainSceneState.opacity = 1;

          // Smooth transition from scatter -> first service at very start (0 -> 0.04)
          if (p < 0.04) {
            brainSceneState.fromShape = "scatter";
            brainSceneState.toShape = SERVICES[0].slug;
            brainSceneState.morphProgress = p / 0.04;
            if (lastIndexRef.current !== 0) {
              lastIndexRef.current = 0;
              setActiveIndex(0);
            }
            return;
          }

          const inner = (p - 0.04) / 0.96;
          const scaled = inner * segments;
          const fromIdx = Math.min(segments - 1, Math.max(0, Math.floor(scaled)));
          const toIdx = Math.min(segments, fromIdx + 1);
          const localT = Math.max(0, Math.min(1, scaled - fromIdx));

          // Hold crisply on each 3D service icon in the middle of its segment, morph cleanly across borders
          const morphT =
            localT < 0.28 ? 0 : localT > 0.72 ? 1 : (localT - 0.28) / 0.44;

          brainSceneState.fromShape = SERVICES[fromIdx].slug;
          brainSceneState.toShape = SERVICES[toIdx].slug;
          brainSceneState.morphProgress = morphT;

          const displayIdx = localT > 0.5 ? toIdx : fromIdx;
          if (displayIdx !== lastIndexRef.current) {
            lastIndexRef.current = displayIdx;
            setActiveIndex(displayIdx);
          }
        },
      });
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [usePinned]);

  // Jump smoothly to any service index when user clicks a pill/number
  const jumpToService = (index: number) => {
    setActiveIndex(index);
    lastIndexRef.current = index;

    if (usePinned && triggerRef.current) {
      const st = triggerRef.current;
      const segments = SERVICES.length - 1;
      const innerProgress = index / segments;
      const totalProgress = 0.04 + innerProgress * 0.96;
      const targetY = st.start + (st.end - st.start) * totalProgress;
      const lenis = getLenisInstance();
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    } else if (!shouldReduceMotion) {
      setScenePreset(SERVICES[index].slug, {
        offsetX: 0,
        offsetY: 0.2,
        scale: 0.85,
        frontBias: 0.92,
        opacity: 0.85,
      });
    }
  };

  // Mobile/touch layout: clean interactive morphing cards with zero touch-pin glitches
  if (!usePinned) {
    return (
      <section
        id="chapter-services"
        aria-label="Our Services — Core Expertise"
        className="relative z-10 py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#101A45]/72"
        />
        <div className="relative z-10 container-editorial">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC] mb-3">
              What We Do &middot; 10 Core Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Core Expertise
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
              From strategy to execution, we deliver comprehensive technology solutions
              that drive transformation and growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES.map((service) => (
              <MobileServiceCard
                key={service.slug}
                service={service}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <MagneticButton to="/services" variant="outline-light" size="md">
              View All Services
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    );
  }

  const active = SERVICES[activeIndex];

  return (
    <section
      id="chapter-services"
      ref={sectionRef}
      aria-label="Our Services — Particles Become Services"
      className="relative z-10 h-[100svh] w-full flex flex-col justify-between pt-20 pb-8 overflow-hidden"
    >
      {/* Left legibility veil keeping the right 3D particle icon stage bright and unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(92deg, rgba(16,26,69,0.88) 0%, rgba(16,26,69,0.58) 50%, rgba(16,26,69,0.06) 76%, transparent 100%)",
        }}
      />

      {/* Top Section Header */}
      <div className="relative z-10 container-editorial flex items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC]">
            What We Do &middot; Particles Become Services
          </p>
          <h2 className="font-display text-2xl xl:text-3xl font-extrabold text-white mt-1">
            Core Expertise
          </h2>
        </div>

        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/78 hover:text-[#47C1EC] transition-colors"
        >
          View All Services
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {/* Main Split Stage: Left Service Glass Card + Right Open 3D Particle Icon */}
      <div className="relative z-10 container-editorial my-auto py-4">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* Compact vertical numeric index (01..10) */}
          <nav
            aria-label="Service chapter index"
            className="col-span-1 flex flex-col items-start gap-1.5"
          >
            {SERVICES.map((svc, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => jumpToService(idx)}
                  aria-label={`Jump to ${svc.title}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className={cn(
                    "group flex items-center gap-2 text-xs font-display font-semibold tabular-nums transition-all py-0.5",
                    isCurrent ? "text-white scale-105" : "text-white/42 hover:text-white/80"
                  )}
                >
                  <span
                    className={cn(
                      "h-[2px] rounded-full transition-all duration-300",
                      isCurrent ? "w-5" : "w-2 bg-white/30 group-hover:w-3.5"
                    )}
                    style={isCurrent ? { backgroundColor: svc.accentHex } : undefined}
                  />
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Glassmorphism 3D Tilt Service Card */}
          <div className="col-span-6 xl:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, x: -24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.98 }}
                transition={{ duration: 0.34, ease: CINEMATIC_EASE }}
              >
                <TiltCard
                  maxTilt={5}
                  gradientBorder
                  glareColor="rgba(255,255,255,0.12)"
                  className="glass-card-dark rounded-3xl p-7 xl:p-9"
                >
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg",
                        active.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                      )}
                      style={{ backgroundColor: active.accentHex }}
                    >
                      <BrandIcon name={active.iconName} size={23} />
                    </span>
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/55 tabular-nums">
                      {String(active.index + 1).padStart(2, "0")} / {SERVICES.length}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl xl:text-[1.85rem] font-extrabold text-white leading-tight">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#47C1EC]">
                    {active.headline}
                  </p>
                  <p className="mt-3.5 text-sm xl:text-[0.96rem] text-white/80 leading-relaxed">
                    {active.desc}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-5">
                    {active.deliver.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs xl:text-[13px] text-white/85 leading-snug"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0"
                          style={{ color: active.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <MagneticButton to={`/services/${active.slug}`} variant="cyan" size="sm">
                      Explore Details
                      <ArrowRight size={15} aria-hidden="true" />
                    </MagneticButton>

                    <div className="flex flex-wrap gap-1.5">
                      {active.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/8 border border-white/12 px-2.5 py-0.5 text-[11px] font-medium text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right open stage — exposes the live morphing 3D particle icon cleanly */}
          <div className="col-span-5 xl:col-span-6 pointer-events-none h-[420px] flex items-end justify-end">
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
                3D Formation
              </p>
              <p className="font-display text-sm font-semibold text-white/85 mt-0.5">
                {active.shapeLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom slim horizontal progress strip across all 10 services */}
      <div className="relative z-10 container-editorial">
        <div className="flex items-center gap-1.5" role="presentation">
          {SERVICES.map((svc, idx) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() => jumpToService(idx)}
              title={svc.title}
              aria-label={`View ${svc.title}`}
              className="group flex-1 py-2"
            >
              <span
                className={cn(
                  "block h-[3px] w-full rounded-full transition-all duration-300",
                  idx === activeIndex
                    ? "opacity-100"
                    : idx < activeIndex
                    ? "bg-white/40"
                    : "bg-white/15 group-hover:bg-white/35"
                )}
                style={idx === activeIndex ? { backgroundColor: svc.accentHex } : undefined}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Hidden-visually semantic index of all 10 services for screen-reader & SEO completeness */}
      <ul className="sr-only">
        {SERVICES.map((svc) => (
          <li key={svc.slug}>
            <Link to={`/services/${svc.slug}`}>
              {svc.title}: {svc.desc}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MobileServiceCard({
  service,
  shouldReduceMotion,
}: {
  service: ServiceItem;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      onViewportEnter={() => {
        if (!shouldReduceMotion) {
          setScenePreset(service.slug, {
            offsetX: 0,
            offsetY: 0,
            scale: 0.85,
            frontBias: 0.9,
            opacity: 0.55,
          });
        }
      }}
      transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
      className="glass-card-dark gradient-border-glow rounded-2xl p-6 flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <span
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-xl",
            service.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
          )}
          style={{ backgroundColor: service.accentHex }}
        >
          <BrandIcon name={service.iconName} size={20} />
        </span>
        <span className="font-display text-xs font-semibold text-white/50 tabular-nums">
          {String(service.index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
      <p className="mt-2 text-sm text-white/78 leading-relaxed">{service.desc}</p>
      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/82">
        {service.deliver.map((d) => (
          <li key={d} className="flex items-start gap-2">
            <CheckCircle2
              size={14}
              className="mt-0.5 shrink-0"
              style={{ color: service.accentHex }}
              aria-hidden="true"
            />
            <span>{d}</span>
          </li>
        ))}
      </ul>
      <Link
        to={`/services/${service.slug}`}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#47C1EC] hover:text-white transition-colors"
      >
        Explore Details
        <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </motion.article>
  );
}
