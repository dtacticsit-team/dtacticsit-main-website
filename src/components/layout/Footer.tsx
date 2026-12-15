import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import logoImg from "@/assets/dtactics-logo.png";
import { COMPANY_INFO, SERVICES } from "@/data/companyData";

const COMPANY_LINKS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
  { label: "Privacy Policy", path: "/privacy" },
  { label: "Terms & Conditions", path: "/terms" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-20 bg-[#0C1438] text-white">
      {/* Subtle animated 5-colour brand gradient line */}
      <div className="h-[3px] w-full brand-gradient-line" aria-hidden="true" />

      <div className="container-editorial py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="DTactics IT — Home"
              className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-md transition-transform hover:scale-[1.02]"
            >
              <img
                src={logoImg}
                alt="D'Tactics Information Technologies"
                width={644}
                height={228}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {COMPANY_INFO.footerTagline}
            </p>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/8 px-4 py-2 text-xs font-semibold text-white hover:bg-[#167A3B] hover:border-[#167A3B] transition-colors"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4 lg:ml-40">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#47C1EC] mb-4">
              Services
            </h2>
            <ul className="flex flex-col gap-y-2.5">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-white/72 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/services"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#47C1EC] hover:text-white transition-colors"
            >
              Show More
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#47C1EC] mb-4">
              Company
            </h2>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/72 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#47C1EC] mb-4">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-white/75">
              {COMPANY_INFO.offices.map((office) => (
                <li key={office.name} className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#F29A16]"
                    aria-hidden="true"
                  />
                  <span>{office.shortLocation}</span>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-[#47C1EC]" aria-hidden="true" />
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(COMPANY_INFO.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-[#82B923]" aria-hidden="true" />
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© {year} DTactics IT. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
