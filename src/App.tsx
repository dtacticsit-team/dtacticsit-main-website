import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { getLenisInstance, useSmoothScroll } from "@/hooks/useSmoothScroll";
import { CanvasBackdrop } from "@/components/layout/CanvasBackdrop";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { pageTransitionVariant } from "@/animations/variants";
import HomePage from "@/pages/HomePage";

// Route-level code splitting for secondary pages
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}

function PageFallback() {
  return (
    <div className="relative z-10 min-h-[60vh] flex items-center justify-center">
      <div className="h-1 w-28 rounded-full overflow-hidden bg-white/10">
        <div className="h-full w-full brand-gradient-line" />
      </div>
    </div>
  );
}

function AppRoutes({ isMobile }: { isMobile: boolean }) {
  const location = useLocation();

  return (
    <>
      <ScrollManager />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          variants={pageTransitionVariant}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Suspense fallback={<PageFallback />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage isMobile={isMobile} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function App() {
  const capabilities = useDeviceCapabilities();

  // Enable Lenis smooth scrolling on non-reduced-motion devices
  useSmoothScroll(capabilities.prefersReducedMotion);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Scroll progress indicator in animated 5-colour brand gradient */}
        <ScrollProgress />

        {/* Desktop fine-pointer custom dot + ring cursor */}
        <CustomCursor />

        {/* Single persistent fixed WebGL Digital Brain canvas (lazy-loaded after first paint) */}
        <CanvasBackdrop capabilities={capabilities} />

        {/* Sticky glass navbar (hides on scroll down, shows on scroll up) */}
        <Navbar />

        <main id="main-content" className="relative z-10 min-h-screen">
          <AppRoutes isMobile={capabilities.isMobile} />
        </main>

        <Footer />
        <WhatsAppFloat />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
