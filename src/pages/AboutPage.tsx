import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import {
  ABOUT_CONTENT,
  COMPANY_INFO,
  COMPANY_STATS,
  COMPANY_VALUES,
  WHY_CHOOSE_US,
} from "@/data/companyData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { WordReveal, LineReveal } from "@/components/ui/TextReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { fadeUpVariant } from "@/animations/variants";

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  usePageMeta({
    title: "About Us | DTactics IT",
    description: ABOUT_CONTENT.pageIntro,
    path: "/about",
  });

  useEffect(() => {
    setScenePreset("globe", {
      offsetX: 2.15,
      offsetY: 0.15,
      scale: 0.9,
      frontBias: 0,
      autoSpin: 0.22,
      globeLinesOpacity: 0.85,
      synapseIntensity: 0,
      explosion: 0,
      opacity: 0.92,
    });
  }, []);

  return (
    <div className="relative z-10">
      {/* Smaller 3D Hero reusing shared particle system (Globe shape) */}
      <section className="relative min-h-[62svh] flex items-center pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(16,26,69,0.86) 0%, rgba(16,26,69,0.52) 55%, rgba(16,26,69,0.12) 100%)",
          }}
        />
        <div className="relative z-10 container-editorial">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC] mb-4">
              {ABOUT_CONTENT.pageEyebrow}
            </p>
            <WordReveal
              as="h1"
              immediate
              text={ABOUT_CONTENT.pageHeading}
              highlightWords={["Digital", "Excellence"]}
              className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.09] tracking-[-0.025em]"
            />
            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/82 leading-relaxed">
              {ABOUT_CONTENT.pageIntro}
            </p>
          </div>
        </div>
      </section>

      {/* Smooth Navy -> White transition */}
      <div
        aria-hidden="true"
        className="h-20 sm:h-28 w-full"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,26,69,0) 0%, rgba(255,255,255,0.85) 75%, #FFFFFF 100%)",
        }}
      />

      {/* Our Story + Stats */}
      <section className="relative z-20 bg-white text-[#101A45] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-3">
                {ABOUT_CONTENT.storyEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#A10F48] leading-tight">
                {ABOUT_CONTENT.storyHeading}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-[1.72] text-[#101A45]/84">
                {ABOUT_CONTENT.storyParagraphs.map((para, i) => (
                  <LineReveal key={i} delay={i * 0.08}>
                    <p>{para}</p>
                  </LineReveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <TiltCard
                maxTilt={5}
                className="rounded-3xl overflow-hidden shadow-[0_24px_56px_-22px_rgba(16,26,69,0.28)] border border-[#101A45]/10"
              >
                <div className="aspect-[16/10] w-full bg-[#101A45]">
                  <img
                    src="/images/about-engineering.jpg"
                    alt="DTactics IT collaborative engineering workspace"
                    width={1248}
                    height={832}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
              </TiltCard>

              <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4">
                {COMPANY_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="relative overflow-hidden rounded-2xl border border-[#101A45]/10 bg-[#F7F9FC] p-5 text-center"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3px]"
                      style={{ backgroundColor: stat.accentHex }}
                    />
                    <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums text-[#101A45]">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#101A45]/75 leading-snug">
                      {stat.label === "Global Locations" ? "Global Offices" : stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values — What Drives Us (6 exact values from live site) */}
      <section className="relative z-20 bg-[#F7F9FC] text-[#101A45] py-20 sm:py-24 border-y border-[#101A45]/8">
        <div className="container-editorial">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-3">
              Our Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#A10F48] leading-tight">
              What Drives Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_VALUES.map((val, idx) => (
              <motion.div
                key={val.title}
                variants={fadeUpVariant}
                initial={shouldReduceMotion ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                custom={idx * 0.06}
              >
                <TiltCard
                  maxTilt={5}
                  glareColor="rgba(21,155,203,0.08)"
                  className="h-full rounded-3xl border border-[#101A45]/10 bg-white p-7 sm:p-8 shadow-[0_14px_34px_-22px_rgba(16,26,69,0.18)]"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl mb-5 ${
                      val.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                    }`}
                    style={{ backgroundColor: val.accentHex }}
                  >
                    <BrandIcon name={val.iconName} size={22} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#101A45]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[0.95rem] text-[#101A45]/76 leading-relaxed">
                    {val.desc}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Global Presence */}
      <section className="relative z-20 bg-white text-[#101A45] py-20 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-3">
                Why DTactics IT
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#A10F48] mb-8">
                Why Choose Us
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_US.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#101A45]/10 bg-[#F7F9FC] p-6"
                  >
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white mb-4"
                      style={{ backgroundColor: item.accentHex }}
                    >
                      <BrandIcon name={item.iconName} size={19} />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#101A45]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#101A45]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-3">
                Global Presence
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#A10F48] mb-8">
                Three Continents, One Team
              </h2>
              <div className="space-y-4">
                {COMPANY_INFO.offices.map((office) => (
                  <div
                    key={office.name}
                    className="rounded-2xl border border-[#101A45]/10 bg-[#F7F9FC] p-6 flex items-start gap-4"
                  >
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: office.accentHex }}
                    >
                      <MapPin size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#101A45]">
                        {office.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#101A45]/78">{office.fullLocation}</p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D789E]">
                        {office.region}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navy CTA Band */}
      <section className="relative z-20 bg-[#101A45] text-white py-20 sm:py-24 overflow-hidden">
        <div aria-hidden="true" className="mesh-glow-dark pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 container-editorial text-center max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {ABOUT_CONTENT.ctaHeading}
          </h2>
          <p className="mt-4 text-base text-white/80 leading-relaxed">
            {ABOUT_CONTENT.ctaSubtext}
          </p>
          <div className="mt-8">
            <MagneticButton to="/contact" variant="cyan" size="lg">
              {ABOUT_CONTENT.ctaLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
