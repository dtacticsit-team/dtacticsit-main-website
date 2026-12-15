import { useEffect } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO, PAGE_COPY } from "@/data/companyData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { WordReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactForm } from "@/components/ui/ContactForm";
import { getLenisInstance } from "@/hooks/useSmoothScroll";

export default function ContactPage() {
  usePageMeta({
    title: "Contact Us | DTactics IT",
    description: PAGE_COPY.contactPage.subtitle,
    path: "/contact",
  });

  useEffect(() => {
    setScenePreset("logo", {
      offsetX: 2.15,
      offsetY: 0.1,
      scale: 0.94,
      frontBias: 0.94,
      synapseIntensity: 0,
      globeLinesOpacity: 0,
      explosion: 0,
      opacity: 1,
      bloomBoost: 0,
      chromaticAmount: 0,
      autoSpin: 0.12,
    });
  }, []);

  useEffect(() => {
    const scrollTimer = window.setTimeout(() => {
      const contactDetails = document.getElementById("contact-details");
      if (!contactDetails) return;

      const lenis = getLenisInstance();
      if (lenis) {
        lenis.scrollTo(contactDetails, { immediate: true });
      } else {
        contactDetails.scrollIntoView({ block: "start", behavior: "auto" });
      }
    }, 180);

    return () => window.clearTimeout(scrollTimer);
  }, []);

  return (
    <div className="relative z-10">
      {/* Smaller 3D Hero reusing shared particle system (DTactics IT Ribbon "D" mark) */}
      <section className="relative min-h-[58svh] flex items-center pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(16,26,69,0.86) 0%, rgba(16,26,69,0.52) 56%, rgba(16,26,69,0.08) 100%)",
          }}
        />
        <div className="relative z-10 container-editorial">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC] mb-4">
              {PAGE_COPY.contactPage.eyebrow}
            </p>
            <WordReveal
              as="h1"
              immediate
              text={PAGE_COPY.contactPage.heading}
              highlightWords={["Conversation"]}
              className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.09] tracking-[-0.025em]"
            />
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/82 leading-relaxed">
              {PAGE_COPY.contactPage.subtitle}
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
            "linear-gradient(180deg, rgba(16,26,69,0) 0%, rgba(255,255,255,0.86) 75%, #FFFFFF 100%)",
        }}
      />

      {/* Crisp White Contact Details + Form */}
      <section
        id="contact-details"
        className="relative z-20 bg-white text-[#101A45] py-16 sm:py-24 overflow-hidden scroll-mt-24"
      >
        <div
          aria-hidden="true"
          className="mesh-glow-light pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0D789E] mb-2">
                  Direct Channels
                </p>
                <h2 className="font-display text-3xl font-extrabold text-[#A10F48]">
                  {PAGE_COPY.contactPage.sectionHeading}
                </h2>
              </div>

              {COMPANY_INFO.offices.map((office) => (
                <div
                  key={office.name}
                  className="flex items-start gap-4 rounded-2xl border border-[#101A45]/10 bg-[#F7F9FC] p-6"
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
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-[#101A45]/10 bg-[#F7F9FC] p-6 space-y-4">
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

              <div className="pt-1">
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

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
