import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PAGE_COPY, SERVICES } from "@/data/companyData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { WordReveal } from "@/components/ui/TextReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { fadeUpVariant } from "@/animations/variants";
import { cn } from "@/utils/cn";

export default function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();
  const [previewSlug, setPreviewSlug] = useState(SERVICES[9].slug);

  usePageMeta({
    title: "Services | DTactics IT",
    description: PAGE_COPY.servicesPage.subtitle,
    path: "/services",
  });

  useEffect(() => {
    setScenePreset("ai-ml", {
      offsetX: 2.1,
      offsetY: 0.12,
      scale: 0.9,
      frontBias: 0.9,
      synapseIntensity: 0,
      globeLinesOpacity: 0,
      explosion: 0,
      opacity: 0.95,
    });
  }, []);

  const handlePreview = (slug: (typeof SERVICES)[number]["slug"]) => {
    setPreviewSlug(slug);
    if (!shouldReduceMotion) {
      setScenePreset(slug, {
        offsetX: 2.1,
        offsetY: 0.12,
        scale: 0.9,
        frontBias: 0.92,
        synapseIntensity: 0,
        globeLinesOpacity: 0,
        explosion: 0,
        opacity: 0.95,
      });
    }
  };

  return (
    <div className="relative z-10">
      {/* Smaller 3D Hero reusing shared particle system (interactive shape selector) */}
      <section className="relative min-h-[64svh] flex items-center pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(16,26,69,0.88) 0%, rgba(16,26,69,0.52) 55%, rgba(16,26,69,0.08) 100%)",
          }}
        />
        <div className="relative z-10 container-editorial">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC] mb-4">
              {PAGE_COPY.servicesPage.eyebrow} &middot; 10 Core Disciplines
            </p>
            <WordReveal
              as="h1"
              immediate
              text={PAGE_COPY.servicesPage.heading}
              highlightWords={["Digital", "Solutions"]}
              className="font-display text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold text-white leading-[1.09] tracking-[-0.025em]"
            />
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/82 leading-relaxed">
              {PAGE_COPY.servicesPage.subtitle}
            </p>

            {/* Quick interactive 3D icon morph selector */}
            {!shouldReduceMotion && (
              <div className="mt-8 flex flex-wrap gap-2">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => handlePreview(svc.slug)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                      previewSlug === svc.slug
                        ? "border-white bg-white text-[#101A45] font-semibold"
                        : "border-white/20 bg-white/8 text-white/80 hover:bg-white/16 hover:text-white"
                    )}
                  >
                    {svc.title}
                  </button>
                ))}
              </div>
            )}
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

      {/* Full 10-Service Catalog on Crisp White Surface */}
      <section className="relative z-20 bg-white text-[#101A45] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.slug}
                variants={fadeUpVariant}
                initial={shouldReduceMotion ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
                custom={(idx % 2) * 0.08}
              >
                <TiltCard
                  maxTilt={4}
                  glareColor="rgba(21,155,203,0.08)"
                  className="h-full rounded-3xl border border-[#101A45]/10 bg-[#F7F9FC] p-7 sm:p-9 flex flex-col justify-between transition-colors hover:bg-white hover:border-[#101A45]/20 shadow-[0_18px_42px_-26px_rgba(16,26,69,0.2)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span
                        className={cn(
                          "inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-md",
                          service.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                        )}
                        style={{ backgroundColor: service.accentHex }}
                      >
                        <BrandIcon name={service.iconName} size={22} />
                      </span>
                      <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#101A45]/45 tabular-nums">
                        {String(idx + 1).padStart(2, "0")} / {SERVICES.length}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-extrabold text-[#A10F48]">
                      {service.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#0D789E]">
                      {service.headline}
                    </p>
                    <p className="mt-3.5 text-sm sm:text-base text-[#101A45]/80 leading-relaxed">
                      {service.desc}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-[#101A45]/10">
                      {service.deliver.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#101A45]/82 leading-snug"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[#0D789E]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#101A45]/8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white border border-[#101A45]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#101A45]/75"
                        >
                          {t}
                        </span>
                      ))}
                      {service.technologies.length > 4 && (
                        <span className="px-1.5 py-0.5 text-[11px] font-medium text-[#101A45]/55">
                          +{service.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D789E] hover:text-[#A10F48] transition-colors"
                    >
                      Explore Details
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Navy CTA Band */}
      <section className="relative z-20 bg-[#101A45] text-white py-20 sm:py-24 overflow-hidden">
        <div aria-hidden="true" className="mesh-glow-dark pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 container-editorial text-center max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {PAGE_COPY.servicesPage.ctaHeading}
          </h2>
          <p className="mt-4 text-base text-white/80 leading-relaxed">
            {PAGE_COPY.servicesPage.ctaSubtitle}
          </p>
          <div className="mt-8">
            <MagneticButton to="/contact" variant="cyan" size="lg">
              {PAGE_COPY.servicesPage.ctaLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
