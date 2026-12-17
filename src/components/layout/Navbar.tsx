import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { SERVICES } from "@/data/companyData";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE } from "@/animations/variants";
import { cn } from "@/utils/cn";

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isServicesActive =
    location.pathname === "/services" || location.pathname.startsWith("/services/");

  // Keep the fixed navbar visible while updating its scrolled appearance.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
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

  // Close the mobile navigation on Escape.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    cn(
      "relative py-1.5 text-sm font-medium tracking-[0.01em] transition-colors",
      active ? "text-[#101A45]" : "text-[#101A45]/78 hover:text-[#A10F48]"
    );

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[70]"
    >
      <div
        className={cn(
          "mx-3 mt-3 rounded-2xl border transition-all duration-300 sm:mx-4 lg:mx-6",
          scrolled
            ? "bg-white/95 backdrop-blur-2xl border-[#101A45]/10 shadow-[0_20px_50px_-24px_rgba(4,8,26,0.24),inset_0_1px_0_rgba(255,255,255,0.8)] py-2.5"
            : "bg-white/95 backdrop-blur-2xl border-[#101A45]/10 shadow-[0_16px_42px_-22px_rgba(4,8,26,0.2),inset_0_1px_0_rgba(255,255,255,0.8)] py-3.5"
        )}
      >
        <div className="container-editorial relative flex items-center justify-between gap-4">
          {/* Unmodified original DTactics IT logo presented cleanly on a crisp white plate */}
          <Link
            to="/"
            aria-label="DTactics IT — Home"
            className="group inline-flex items-center rounded-xl transition-transform duration-200 hover:scale-[1.02]"
          >
            <BrandLogo compact />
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

            <Link to="/services" className={navLinkClass(isServicesActive)}>
              Services
              {isServicesActive && (
                <motion.span
                  layoutId="nav-active-bar"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full brand-gradient-line"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </Link>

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
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#101A45]/15 bg-[#101A45]/5 text-[#101A45] transition-colors hover:bg-[#101A45]/10"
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
                <div className="flex items-center gap-1">
                  <Link
                    to="/services"
                    className={cn(
                      "flex-1 rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                      isServicesActive
                        ? "bg-white/12 text-white"
                        : "text-white/80 hover:bg-white/8 hover:text-white"
                    )}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-label={mobileServicesOpen ? "Collapse service links" : "Expand service links"}
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white/80 transition-colors hover:bg-white/8 hover:text-white"
                  >
                    <ChevronDown
                      size={18}
                      className={cn(
                        "transition-transform duration-200",
                        mobileServicesOpen && "rotate-180 text-[#47C1EC]"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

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
