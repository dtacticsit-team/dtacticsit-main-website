import { useEffect } from "react";
import { TERMS_AND_CONDITIONS } from "@/data/companyData";
import { usePageMeta } from "@/hooks/usePageMeta";
import { setScenePreset } from "@/three/sceneState";
import { BackButton } from "@/components/ui/BackButton";

export default function TermsPage() {
  usePageMeta({
    title: "Terms & Conditions | DTactics IT",
    description:
      "Read the DTactics IT Terms & Conditions governing use of our website and digital transformation services.",
    path: "/terms",
  });

  useEffect(() => {
    setScenePreset("brain", {
      offsetX: 2.2,
      offsetY: 0.2,
      scale: 0.85,
      synapseIntensity: 0.6,
      opacity: 0.55,
    });
  }, []);

  return (
    <div className="relative z-10">
      <section className="relative pt-32 pb-16 bg-[#101A45]/75">
        <div className="container-editorial max-w-3xl">
          <BackButton />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47C1EC] mb-3">
            Legal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-white/72">
            Last updated: {TERMS_AND_CONDITIONS.updated}
          </p>
        </div>
      </section>

      <section className="relative z-20 bg-white text-[#101A45] py-16 sm:py-24">
        <div className="container-editorial max-w-3xl space-y-10">
          {TERMS_AND_CONDITIONS.sections.map((section) => (
            <article key={section.heading} className="border-b border-[#101A45]/10 pb-8 last:border-b-0">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#A10F48] mb-3">
                {section.heading}
              </h2>
              <p className="text-base text-[#101A45]/82 leading-[1.75]">{section.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
