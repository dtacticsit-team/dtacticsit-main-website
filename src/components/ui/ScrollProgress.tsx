import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[80] h-[3px] pointer-events-none bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left brand-gradient-line shadow-[0_0_10px_rgba(21,155,203,0.55)]"
      />
    </div>
  );
}
