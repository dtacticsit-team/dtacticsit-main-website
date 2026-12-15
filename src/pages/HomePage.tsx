import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMPANY_INFO } from "@/data/companyData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExplosionSection } from "@/components/sections/ExplosionSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HorizontalShowcaseSection } from "@/components/sections/HorizontalShowcaseSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { ContactSection } from "@/components/sections/ContactSection";

interface HomePageProps {
  isMobile: boolean;
}

export default function HomePage({ isMobile }: HomePageProps) {
  usePageMeta({
    title: COMPANY_INFO.metaTitle,
    description: COMPANY_INFO.metaDescription,
    path: "/",
  });

  useEffect(() => {
    setScenePreset("brain", {
      offsetX: 1.85,
      offsetY: 0,
      scale: 1.05,
      autoSpin: 0.22,
      frontBias: 0,
      synapseIntensity: 1,
      globeLinesOpacity: 0,
      explosion: 0,
      preFlash: 0,
      shockwave: 0,
      streamFlow: 0,
      opacity: 1,
    });

    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div>
      {/* Chapter 1: Brain Forming */}
      <HeroSection />

      {/* Chapter 2: Pinned Brain Explosion Transition (~150vh) */}
      <ExplosionSection />

      {/* Chapter 3: Scattered Intelligence — About & Stats (Navy -> White -> Navy) */}
      <AboutSection />

      {/* Chapter 4: Particles Become Services (10 verified services morphing 3D icons) */}
      <ServicesSection isMobile={isMobile} />

      {/* Chapter 5: Horizontal 3D Showcase (Approach & Enterprise Solutions) + Why Choose Us */}
      <HorizontalShowcaseSection isMobile={isMobile} />

      {/* Chapter 6: Neural Network Globe — All 47 Verified Technologies */}
      <TechnologySection />

      {/* Chapter 7: Brain Reassembles — Contact & Offices (Note: Portfolio omitted as original site has no portfolio section) */}
      <ContactSection />
    </div>
  );
}
