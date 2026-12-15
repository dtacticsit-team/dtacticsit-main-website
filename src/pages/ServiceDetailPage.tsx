import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/companyData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { WordReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const serviceIndex = SERVICES.findIndex((s) => s.slug === slug);
  const service = serviceIndex >= 0 ? SERVICES[serviceIndex] : null;

  usePageMeta({
    title: service ? `${service.title} | DTactics IT` : "Service Not Found | DTactics IT",
    description: service
      ? `${service.headline}. ${service.desc}`
      : "Explore all digital transformation services by DTactics IT.",
    path: service ? `/services/${service.slug}` : "/services",
  });

  useEffect(() => {
    if (!service) return;
    setScenePreset(service.slug, {
      offsetX: 2.1,
      offsetY: 0.1,
      scale: 0.96,
      frontBias: 0.92,
      synapseIntensity: 0,
      globeLinesOpacity: 0,
      explosion: 0,
      opacity: 0.98,
    });
  }, [service]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const prevService = SERVICES[(serviceIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(serviceIndex + 1) % SERVICES.length];

  return (
    <div className="relative z-10">
      {/* 3D Service Icon Hero reusing shared particle system */}
      <section className="relative min-h-[64svh] flex items-center pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(16,26,69,0.88) 0%, rgba(16,26,69,0.52) 55%, rgba(16,26,69,0.06) 100%)",
          }}
        />
        <div className="relative z-10 container-editorial">
          <div className="max-w-2xl">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/75 hover:text-[#47C1EC] transition-colors mb-7"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              All Services
            </Link>

            <div className="flex items-center gap-3.5 mb-5">
              <span
                className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl shadow-lg ${
                  service.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                }`}
                style={{ backgroundColor: service.accentHex }}
              >
                <BrandIcon name={service.iconName} size={25} />
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#47C1EC]">
                {service.title}
              </span>
            </div>

            <WordReveal
              key={service.slug}
              as="h1"
              immediate
              text={service.headline}
              className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.09] tracking-[-0.025em]"
            />

            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/84 leading-relaxed">
              {service.problem}
            </p>

            <div className="mt-8">
              <MagneticButton to="/contact" variant="cyan" size="md">
                Get Free Consultation
                <ArrowRight size={17} aria-hidden="true" />
              </MagneticButton>
            </div>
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

      {/* Deliverables & Key Benefits */}
      <section className="relative z-20 bg-white text-[#101A45] py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="rounded-3xl border border-[#101A45]/10 bg-[#F7F9FC] p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-2">
                Scope &amp; Execution
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#A10F48] mb-7">
                What We Deliver
              </h2>
              <ul className="space-y-4">
                {service.deliver.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-base text-[#101A45]/88 leading-relaxed"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#0D789E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#101A45]/10 bg-[#F7F9FC] p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-2">
                Business Outcomes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#A10F48] mb-7">
                Key Benefits
              </h2>
              <ul className="space-y-4">
                {service.benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-base text-[#101A45]/88 leading-relaxed"
                  >
                    <Sparkles
                      size={20}
                      className="mt-0.5 shrink-0"
                      style={{
                        color:
                          service.accentHex === "#E6C51B" ? "#9C7D00" : service.accentHex,
                      }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies We Use */}
          <div className="mt-14 pt-12 border-t border-[#101A45]/10">
            <h2 className="font-display text-2xl font-extrabold text-[#A10F48] mb-5">
              Technologies We Use
            </h2>
            <div className="flex flex-wrap gap-3">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-full border border-[#101A45]/14 bg-[#F7F9FC] px-4 py-2 text-sm font-semibold text-[#101A45]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: service.accentHex }}
                    aria-hidden="true"
                  />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Previous / Next Service Navigation */}
          <div className="mt-14 pt-8 border-t border-[#101A45]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              to={`/services/${prevService.slug}`}
              className="group inline-flex items-center gap-3 rounded-2xl border border-[#101A45]/10 px-5 py-3.5 hover:border-[#159BCB] transition-colors"
            >
              <ArrowLeft size={18} className="text-[#0D789E] group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              <span>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#101A45]/55">
                  Previous Service
                </span>
                <span className="font-display text-sm font-bold text-[#101A45]">
                  {prevService.title}
                </span>
              </span>
            </Link>

            <Link
              to={`/services/${nextService.slug}`}
              className="group inline-flex items-center justify-end gap-3 rounded-2xl border border-[#101A45]/10 px-5 py-3.5 text-right hover:border-[#159BCB] transition-colors"
            >
              <span>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#101A45]/55">
                  Next Service
                </span>
                <span className="font-display text-sm font-bold text-[#101A45]">
                  {nextService.title}
                </span>
              </span>
              <ArrowRight size={18} className="text-[#0D789E] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Navy CTA Band */}
      <section className="relative z-20 bg-[#101A45] text-white py-20 sm:py-24 overflow-hidden">
        <div aria-hidden="true" className="mesh-glow-dark pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 container-editorial text-center max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-base text-white/80 leading-relaxed">
            Let&apos;s discuss how our {service.title.toLowerCase()} expertise can drive
            your business forward.
          </p>
          <div className="mt-8">
            <MagneticButton to="/contact" variant="cyan" size="lg">
              Get Free Consultation
              <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
