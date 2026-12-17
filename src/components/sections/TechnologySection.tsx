import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  TECH_CATEGORIES,
  TECHNOLOGIES,
  type TechnologyEntry,
} from "@/data/companyData";
import { brainSceneState, setScenePreset } from "@/three/sceneState";
import { WordReveal } from "@/components/ui/TextReveal";
import { cn } from "@/utils/cn";

gsap.registerPlugin(ScrollTrigger);

// Curated subset of 14 flagship real technologies that orbit cleanly around the 3D globe without crowding
const ORBIT_FEATURED_NAMES = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "AWS",
  "Azure",
  "Kubernetes",
  "Docker",
  "Terraform",
  "TensorFlow",
  "PyTorch",
  "OpenAI",
  "PostgreSQL",
  "Figma",
];

export function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeCategory, setActiveCategory] =
    useState<(typeof TECH_CATEGORIES)[number]>("All");
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const orbitItems = useMemo(() => {
    if (activeCategory === "All") {
      return ORBIT_FEATURED_NAMES.map((name) =>
        TECHNOLOGIES.find((t) => t.name === name)
      ).filter((t): t is TechnologyEntry => Boolean(t));
    }
    return TECHNOLOGIES.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const filteredDirectory = useMemo(() => {
    if (activeCategory === "All") return TECHNOLOGIES;
    return TECHNOLOGIES.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  // Morph 3D particles into the rotating Neural Network Globe on scroll entry
  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => {
          setScenePreset("globe", {
            offsetX: 0,
            offsetY: 0.25,
            scale: 1.0,
            frontBias: 0,
            autoSpin: 0.2,
            globeLinesOpacity: 0.92,
            synapseIntensity: 0,
            streamFlow: 0,
            explosion: 0,
            opacity: 0.95,
          });
        },
        onEnterBack: () => {
          setScenePreset("globe", {
            offsetX: 0,
            offsetY: 0.25,
            scale: 1.0,
            frontBias: 0,
            autoSpin: 0.2,
            globeLinesOpacity: 0.92,
            synapseIntensity: 0,
            streamFlow: 0,
            explosion: 0,
            opacity: 0.95,
          });
        },
        onLeave: () => {
          brainSceneState.globeLinesOpacity = 0;
        },
        onLeaveBack: () => {
          brainSceneState.globeLinesOpacity = 0;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  // Smooth 60fps elliptical 3D orbit for DOM badges (zero React state re-renders)
  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let angle = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!paused) {
        angle += dt * 0.22;
      }

      const count = orbitItems.length || 1;
      const isNarrow = window.innerWidth < 768;
      const rx = isNarrow ? 132 : Math.min(390, window.innerWidth * 0.31);
      const ry = isNarrow ? 98 : 138;

      for (let i = 0; i < count; i++) {
        const el = badgeRefs.current[i];
        if (!el) continue;
        const theta = angle + (i / count) * Math.PI * 2;
        const tierOffset = (i % 3 - 1) * (isNarrow ? 34 : 52);
        const x = Math.cos(theta) * rx;
        const z = Math.sin(theta); // -1 (back) to +1 (front)
        const y = Math.sin(theta * 0.5 + i) * 18 + z * (ry * 0.42) + tierOffset;

        const scale = 0.78 + (z + 1) * 0.14;
        const opacity = 0.34 + (z + 1) * 0.33;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(Math.round((z + 1) * 20));
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [orbitItems, paused, shouldReduceMotion]);

  return (
    <section
      id="chapter-technology"
      ref={sectionRef}
      aria-label="Technologies We Use — Neural Network Globe"
      className="relative z-10 py-20 sm:py-28 overflow-hidden"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#82B923] mb-3">
            Technology Ecosystem &middot; Neural Network Globe
          </p>
          <WordReveal
            as="h2"
            text="Technologies We Use"
            className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-[-0.02em]"
          />
          <p className="mt-4 text-sm sm:text-base text-white/76 leading-relaxed">
            Connected across our Chennai, Toronto, and Paris delivery hubs, powering every
            software, cloud, DevOps, QA, marketing, and AI solution we engineer.
          </p>
        </div>

        {/* 3D Orbital Badge Stage framing the live rotating WebGL Neural Globe */}
        {!shouldReduceMotion && (
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative mx-auto mt-10 mb-8 h-[320px] sm:h-[410px] w-full max-w-4xl flex items-center justify-center"
          >
            {/* Subtle glowing orbital ring guide */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-[220px] w-[260px] sm:h-[260px] sm:w-[700px] rounded-full border border-white/10"
            />

            {/* Global delivery office markers beneath ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 inset-x-0 flex items-center justify-center gap-6 text-[11px] font-medium uppercase tracking-[0.18em] text-white/60"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#159BCB]" />
                Chennai, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F29A16]" />
                Toronto, Canada
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#82B923]" />
                Paris, France
              </span>
            </div>

            {orbitItems.map((tech, idx) => (
              <Link
                key={`${activeCategory}-${tech.name}`}
                ref={(el) => {
                  badgeRefs.current[idx] = el;
                }}
                to={`/services/${tech.relatedServiceSlug}`}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                className="absolute left-1/2 top-1/2 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#101A45]/82 backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(0,0,0,0.65)] hover:border-[#47C1EC] hover:bg-[#18255C] transition-colors will-change-transform"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: tech.accentHex }}
                  aria-hidden="true"
                />
                {tech.name}
              </Link>
            ))}
          </div>
        )}

        {/* Filterable Full Verified Stack Directory */}
        <div className="mt-10 rounded-3xl glass-card-dark p-6 sm:p-8 max-w-5xl mx-auto">
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center justify-center gap-2 pb-6 border-b border-white/10"
          >
            {TECH_CATEGORIES.map((category) => {
              const isSelected = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                    isSelected
                      ? "bg-[#0D789E] text-white shadow-[0_6px_18px_-4px_rgba(21,155,203,0.65)]"
                      : "bg-white/6 text-white/78 hover:bg-white/14 hover:text-white"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {filteredDirectory.map((tech) => (
              <Link
                key={tech.name}
                to={`/services/${tech.relatedServiceSlug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-white/88 hover:border-white/35 hover:bg-white/12 hover:text-white transition-all"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-125"
                  style={{ backgroundColor: tech.accentHex }}
                  aria-hidden="true"
                />
                {tech.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
