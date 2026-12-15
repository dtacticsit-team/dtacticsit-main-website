import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logoImg from "@/assets/dtactics-logo.png";
import { SERVICES } from "@/data/companyData";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE } from "@/animations/variants";
import { cn } from "@/utils/cn";

export function Navbar() {
  const location = useLocation();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const isServicesActive =
    location.pathname === "/services" || location.pathname.startsWith("/services/");

  // Hide navbar on scroll down, reveal smoothly on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      if (mobileOpen || servicesOpen) {
        setHidden(false);
        lastScrollY.current = y;
        return;
      }
      if (y > 140 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, servicesOpen]);

  // Close dropdowns on route change
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setHidden(false);
  }, [location.pathname]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    cn(
      "relative py-1.5 text-sm font-medium tracking-[0.01em] transition-colors",
      active ? "text-white" : "text-white/78 hover:text-white"
    );

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[70] transition-transform duration-350 ease-out",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div
        className={cn(
          "mx-3 mt-3 rounded-2xl border transition-all duration-300 sm:mx-4 lg:mx-6",
          scrolled
            ? "bg-[#18255C]/48 backdrop-blur-2xl border-white/20 shadow-[0_20px_50px_-24px_rgba(4,8,26,0.76),inset_0_1px_0_rgba(255,255,255,0.16)] py-2.5"
            : "bg-white/[0.08] backdrop-blur-2xl border-white/18 shadow-[0_16px_42px_-22px_rgba(4,8,26,0.68),inset_0_1px_0_rgba(255,255,255,0.12)] py-3.5"
        )}
      >
        <div className="container-editorial relative flex items-center justify-between gap-4">
          {/* Unmodified original DTactics IT logo presented cleanly on a crisp white plate */}
          <Link
            to="/"
            aria-label="DTactics IT — Home"
            className="group inline-flex items-center rounded-xl bg-white px-2.5 py-1 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src={logoImg}
              alt="D'Tactics Information Technologies"
              width={644}
              height={228}
              className="h-8 sm:h-9 w-auto object-contain select-none"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8"
          >
            <Link to="/" className={navLinkClass(location.pathname === "/")}>
              Home
              {location.pathname === "/" && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full brand-gradient-line"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </Link>

            <Link to="/about" className={navLinkClass(location.pathname === "/about")}>
              About
              {location.pathname === "/about" && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full brand-gradient-line"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </Link>

            {/* Services Mega Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={cn(
                  navLinkClass(isServicesActive),
                  "inline-flex items-center gap-1"
                )}
              >
                Services
                <ChevronDown
                  size={15}
                  className={cn(
                    "transition-transform duration-200",
                    servicesOpen && "rotate-180 text-[#47C1EC]"
                  )}
                  aria-hidden="true"
                />
                {isServicesActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full brand-gradient-line"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
                    className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[560px] max-w-[92vw]"
                  >
                    <div className="rounded-2xl bg-white text-[#101A45] border border-[#101A45]/10 shadow-[0_28px_70px_-16px_rgba(10,17,48,0.48)] overflow-hidden">
                      <div className="h-[3px] w-full brand-gradient-line" />
                      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#101A45]/8 bg-[#F7F9FC]">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A10F48]">
                            Our Services
                          </p>
                          <p className="text-xs text-[#101A45]/70 mt-0.5">
                            End-to-end digital solutions across 10 core disciplines
                          </p>
                        </div>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D789E] hover:text-[#A10F48] transition-colors"
                        >
                          View All
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-1 p-2.5">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.slug}
                            role="menuitem"
                            to={`/services/${service.slug}`}
                            className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F7F9FC]"
                          >
                            <span
                              className={cn(
                                "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105",
                                service.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                              )}
                              style={{ backgroundColor: service.accentHex }}
                            >
                              <BrandIcon name={service.iconName} size={15} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-[#101A45] group-hover:text-[#A10F48] transition-colors leading-snug">
                                {service.title}
                              </span>
                              <span className="block text-xs text-[#101A45]/60 line-clamp-1 mt-0.5">
                                {service.headline}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/contact" className={navLinkClass(location.pathname === "/contact")}>
              Contact
              {location.pathname === "/contact" && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full brand-gradient-line"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </Link>

          </nav>

          <MagneticButton
            to="/contact"
            variant="cyan"
            size="sm"
            className="ml-auto hidden md:inline-flex"
          >
            Get Started
          </MagneticButton>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
            className="md:hidden absolute inset-x-3 top-full mt-2 max-h-[calc(100dvh_-_6rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#101A45]/92 shadow-[0_24px_60px_-20px_rgba(4,9,28,0.72)] backdrop-blur-2xl sm:inset-x-4"
          >
            <nav aria-label="Mobile navigation" className="container-editorial py-6 flex flex-col gap-2">
              <Link
                to="/"
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                  location.pathname === "/"
                    ? "bg-white/12 text-white"
                    : "text-white/80 hover:bg-white/8 hover:text-white"
                )}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                  location.pathname === "/about"
                    ? "bg-white/12 text-white"
                    : "text-white/80 hover:bg-white/8 hover:text-white"
                )}
              >
                About
              </Link>
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={cn(
                    "w-full flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                    isServicesActive
                      ? "bg-white/12 text-white"
                      : "text-white/80 hover:bg-white/8 hover:text-white"
                  )}
                >
                  <span>Services</span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      "transition-transform duration-200",
                      mobileServicesOpen && "rotate-180 text-[#47C1EC]"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-white/15 pl-3">
                        <Link
                          to="/services"
                          className="rounded-lg px-3 py-2 text-sm font-semibold text-[#47C1EC] hover:bg-white/8"
                        >
                          All 10 Services →
                        </Link>
                        {SERVICES.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/8 hover:text-white"
                          >
                            <span
                              className={cn(
                                "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
                                service.accentHex === "#E6C51B" ? "text-[#101A45]" : "text-white"
                              )}
                              style={{ backgroundColor: service.accentHex }}
                            >
                              <BrandIcon name={service.iconName} size={13} />
                            </span>
                            <span>{service.title}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/contact"
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                  location.pathname === "/contact"
                    ? "bg-white/12 text-white"
                    : "text-white/80 hover:bg-white/8 hover:text-white"
                )}
              >
                Contact
              </Link>

              <div className="pt-4 mt-2 border-t border-white/10">
                <MagneticButton to="/contact" variant="cyan" size="lg" className="w-full">
                  Get Free Consultation
                  <ArrowRight size={17} aria-hidden="true" />
                </MagneticButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
