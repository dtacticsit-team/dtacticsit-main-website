import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE } from "@/animations/variants";

export default function NotFoundPage() {
  usePageMeta({
    title: "Page Not Found | DTactics IT",
    description: "The requested page could not be found on DTactics IT.",
    path: "/404",
  });

  useEffect(() => {
    setScenePreset("scatter", {
      offsetX: 0,
      offsetY: 0,
      scale: 1,
      explosion: 0.35,
      synapseIntensity: 0,
      globeLinesOpacity: 0,
      autoSpin: 0.14,
      opacity: 0.9,
    });
  }, []);

  return (
    <section className="relative z-10 min-h-[92svh] flex items-center justify-center py-28">
      <div className="container-editorial text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
          className="glass-card-dark gradient-border-glow rounded-3xl px-8 py-14 sm:px-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#47C1EC] mb-3">
            Signal Lost
          </p>
          <h1 className="font-display text-7xl sm:text-8xl font-extrabold tracking-tighter brand-gradient-text">
            404
          </h1>
          <p className="mt-4 font-display text-xl sm:text-2xl font-bold text-white">
            Page Not Found
          </p>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-md mx-auto leading-relaxed">
            The pathway you followed doesn&apos;t exist. Return to the main experience or
            explore our technology services.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/" variant="cyan" size="md">
              <ArrowLeft size={17} aria-hidden="true" />
              Return to Home
            </MagneticButton>
            <MagneticButton to="/services" variant="outline-light" size="md">
              <Compass size={17} aria-hidden="true" />
              Explore Services
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
