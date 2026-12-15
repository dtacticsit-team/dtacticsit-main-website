import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_INFO, PAGE_COPY } from "@/data/companyData";
import { setScenePreset } from "@/three/sceneState";
import { WordReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactForm } from "@/components/ui/ContactForm";
import { cn } from "@/utils/cn";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const reassembleRef = useRef<HTMLDivElement>(null);
  const [formation, setFormation] = useState<"brain" | "logo">("brain");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !reassembleRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: reassembleRef.current,
        start: "top 68%",
        end: "bottom 20%",
        onEnter: () => {
          setFormation("brain");
          setScenePreset("brain", {
            offsetX: 0,
            offsetY: 0.05,
            scale: 1.04,
            frontBias: 0,
            autoSpin: 0.22,
            synapseIntensity: 1,
            globeLinesOpacity: 0,
            explosion: 0,
            opacity: 0.96,
          });
        },
        onEnterBack: () => {
          setScenePreset("brain", {
            offsetX: 0,
            offsetY: 0.05,
            scale: 1.04,
            frontBias: 0,
            autoSpin: 0.22,
            synapseIntensity: 1,
            globeLinesOpacity: 0,
            explosion: 0,
            opacity: 0.96,
          });
        },
      });
    }, reassembleRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const switchFormation = (next: "brain" | "logo") => {
    setFormation(next);
    if (shouldReduceMotion) return;
    if (next === "logo") {
      setScenePreset("logo", {
        offsetX: 0,
        offsetY: 0.05,
        scale: 0.98,
        frontBias: 0.94,
        synapseIntensity: 0,
        globeLinesOpacity: 0,
        explosion: 0,
        opacity: 1,
      });
    } else {
      setScenePreset("brain", {
        offsetX: 0,
        offsetY: 0.05,
        scale: 1.04,
        frontBias: 0,
        autoSpin: 0.22,
        synapseIntensity: 1,
        globeLinesOpacity: 0,
        explosion: 0,
        opacity: 0.96,
      });
    }
  };

  return (
    <section
      id="chapter-contact"
      aria-label="Contact DTactics IT — Brain Reassembles"
      className="relative z-10"
    >
      {/* Part A: 3D Reassembly Finale Banner over Deep Navy */}
      <div
        ref={reassembleRef}
        className="relative min-h-[68vh] flex items-center justify-center py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(16,26,69,0.52) 0%, rgba(16,26,69,0.22) 60%, rgba(16,26,69,0.4) 100%)",
          }}
        />

        <div className="relative z-10 container-editorial text-center max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6C51B] mb-4">
            Brain Reassembles &middot; Partner With Us
          </p>

          <WordReveal
            as="h2"
            text={PAGE_COPY.homeCta.heading}
            className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.12] tracking-[-0.02em]"
          />

          <p className="mt-5 text-base sm:text-lg text-white/82 max-w-xl mx-auto leading-relaxed">
            {PAGE_COPY.homeCta.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/contact" variant="cyan" size="lg">
              {PAGE_COPY.homeCta.buttonLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
          </div>

          {!shouldReduceMotion && (
            <div className="mt-9 inline-flex items-center rounded-full border border-white/15 bg-[#101A45]/65 backdrop-blur-md p-1">
              <button
                type="button"
                onClick={() => switchFormation("brain")}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  formation === "brain"
                    ? "bg-white text-[#101A45]"
                    : "text-white/72 hover:text-white"
                )}
              >
                Digital Brain
              </button>
              <button
                type="button"
                onClick={() => switchFormation("logo")}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  formation === "logo"
                    ? "bg-white text-[#101A45]"
                    : "text-white/72 hover:text-white"
                )}
              >
                D&apos;Tactics Mark
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Smooth Navy -> White transition into Contact Form */}
      <div
        aria-hidden="true"
        className="h-24 sm:h-32 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,26,69,0) 0%, rgba(255,255,255,0.84) 74%, #FFFFFF 100%)",
        }}
      />

      {/* Part B: Crisp White Contact Section (Burgundy headings, Navy body text, Cyan CTAs) */}
      <div className="relative z-20 bg-white text-[#101A45] overflow-hidden">
        <div
          aria-hidden="true"
          className="mesh-glow-light pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 container-editorial py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Verified Contact Details */}
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-3">
                <span className="h-px w-8 bg-[#0D789E]" aria-hidden="true" />
                {PAGE_COPY.contactPage.eyebrow}
              </p>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#A10F48] leading-tight tracking-[-0.02em]">
                {PAGE_COPY.contactPage.heading}
              </h3>

              <p className="mt-4 text-base text-[#101A45]/78 leading-relaxed">
                {PAGE_COPY.contactPage.subtitle}
              </p>

              <div className="mt-9 space-y-6">
                {COMPANY_INFO.offices.map((office) => (
                  <div
                    key={office.name}
                    className="flex items-start gap-4 rounded-2xl border border-[#101A45]/10 bg-[#F7F9FC] p-5"
                  >
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: office.accentHex }}
                    >
                      <MapPin size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-[#101A45]">
                        {office.name}
                      </h4>
                      <p className="mt-0.5 text-sm text-[#101A45]/75">
                        {office.fullLocation}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="space-y-3 pt-2">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#101A45] hover:text-[#0D789E] transition-colors"
                  >
                    <Mail size={19} className="text-[#159BCB] shrink-0" aria-hidden="true" />
                    {COMPANY_INFO.email}
                  </a>
                  <a
                    href={`tel:+${COMPANY_INFO.phoneRaw}`}
                    className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#101A45] hover:text-[#0D789E] transition-colors"
                  >
                    <Phone size={19} className="text-[#82B923] shrink-0" aria-hidden="true" />
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="pt-2">
                  <MagneticButton
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="md"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Chat on WhatsApp
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Right Accessible Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
