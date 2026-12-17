import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/companyData";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CINEMATIC_EASE } from "@/animations/variants";

export function WhatsAppFloat() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  return (
    <div ref={controlsRef} className="fixed bottom-5 right-5 z-[60]">
      <AnimatePresence>
        {servicesOpen && (
          <motion.section
            id="floating-services-panel"
            role="dialog"
            aria-label="Our services"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
            className="absolute bottom-full right-0 mb-3 max-h-[calc(100dvh-9rem)] w-[480px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-[#101A45]/10 bg-white text-[#101A45] shadow-[0_28px_70px_-16px_rgba(10,17,48,0.48)]"
          >
            <div className="h-[3px] w-full brand-gradient-line" />
            <div className="flex items-center justify-between border-b border-[#101A45]/8 bg-[#F7F9FC] px-4 py-2.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A10F48]">
                  Our Services
                </p>
                <p className="mt-0.5 text-xs text-[#101A45]/70">
                  End-to-end digital solutions across 10 core disciplines
                </p>
              </div>
              <Link
                to="/services"
                onClick={() => setServicesOpen(false)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D789E] transition-colors hover:text-[#A10F48]"
              >
                View All
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-0.5 p-2 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onClick={() => setServicesOpen(false)}
                  className="group flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#F7F9FC]"
                >
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${
                      service.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                    }`}
                    style={{ backgroundColor: service.accentHex }}
                  >
                    <BrandIcon name={service.iconName} size={14} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-[#101A45] transition-colors group-hover:text-[#A10F48]">
                      {service.title}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-xs text-[#101A45]/60">
                      {service.headline}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          aria-label={servicesOpen ? "Close services menu" : "Browse services"}
          aria-expanded={servicesOpen}
          aria-controls="floating-services-panel"
          onClick={() => setServicesOpen((open) => !open)}
          data-cursor="hover"
          className={`inline-flex h-12 w-12 items-center justify-center rounded-full p-0 text-white transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            servicesOpen
              ? "bg-[#A10F48] shadow-[0_12px_28px_-6px_rgba(161,15,72,0.55)]"
              : "bg-[#159BCB] shadow-[0_12px_28px_-6px_rgba(21,155,203,0.55)]"
          }`}
        >
          {servicesOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <img
              src="/images/service.ico"
              alt=""
              aria-hidden="true"
              className="h-6 w-6 object-contain"
            />
          )}
        </button>
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with DTactics IT on WhatsApp"
          data-cursor="hover"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#167A3B] text-white shadow-[0_12px_28px_-6px_rgba(22,122,59,0.65)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <MessageCircle size={22} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
