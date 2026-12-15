import { motion, useReducedMotion } from "framer-motion";
import { CINEMATIC_EASE } from "@/animations/variants";
import { cn } from "@/utils/cn";

interface WordRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
  /** When true, runs on mount and keeps initial paint legible for fast LCP */
  immediate?: boolean;
  /** Optional words (0-based indices or substrings) styled with subtle cyan accent */
  highlightWords?: string[];
  highlightClassName?: string;
}

export function WordReveal({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.022,
  immediate = false,
  highlightWords = [],
  highlightClassName = "text-[#47C1EC]",
}: WordRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  if (shouldReduceMotion) {
    return (
      <Tag className={className}>
        {words.map((word, i) => {
          const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
          const isHl = highlightSet.has(clean);
          return (
            <span key={`${word}-${i}`} className={isHl ? highlightClassName : undefined}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag className={cn("overflow-visible", className)}>
      {words.map((word, i) => {
        const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
        const isHl = highlightSet.has(clean);
        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em] last:mr-0"
          >
            <motion.span
              className={cn("inline-block will-change-transform", isHl && highlightClassName)}
              initial={
                immediate
                  ? { y: "38%", opacity: 0.92, filter: "blur(5px)" }
                  : { y: "105%", opacity: 0, filter: "blur(6px)" }
              }
              animate={
                immediate ? { y: "0%", opacity: 1, filter: "blur(0px)" } : undefined
              }
              whileInView={
                immediate ? undefined : { y: "0%", opacity: 1, filter: "blur(0px)" }
              }
              viewport={immediate ? undefined : { once: true, amount: "some" }}
              transition={{
                duration:                 immediate ? 0.38 : 0.68,
                delay: delay + i * stagger,
                ease: CINEMATIC_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface LineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function LineReveal({ children, className, delay = 0 }: LineRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "32px", opacity: 0, filter: "blur(5px)" }}
        whileInView={{ y: "0px", opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.72, delay, ease: CINEMATIC_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
