import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/utils/cn";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface MagneticButtonProps {
  children: ReactNode;
  variant?: "cyan" | "outline-light" | "outline-dark" | "burgundy" | "whatsapp";
  size?: "sm" | "md" | "lg";
  className?: string;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
  // Rich accessible cyan gradient grounded in #159BCB glow with ≥4.6:1 contrast for white labels
  cyan: "bg-gradient-to-r from-[#0A678A] to-[#0D789E] border border-[#159BCB]/70 text-white shadow-[0_12px_30px_-8px_rgba(21,155,203,0.62)] hover:shadow-[0_16px_38px_-6px_rgba(21,155,203,0.84)] hover:from-[#0C749A] hover:to-[#0F83AD]",
  "outline-light":
    "bg-white/10 text-white border border-white/30 backdrop-blur-md hover:bg-white/18 hover:border-white/55",
  "outline-dark":
    "bg-transparent text-[#101A45] border-2 border-[#101A45]/25 hover:border-[#159BCB] hover:text-[#0D789E] hover:bg-[#159BCB]/5",
  burgundy:
    "bg-[#A10F48] text-white shadow-[0_12px_28px_-8px_rgba(161,15,72,0.45)] hover:bg-[#870C3C]",
  whatsapp:
    "bg-[#167A3B] text-white shadow-[0_12px_28px_-8px_rgba(22,122,59,0.5)] hover:bg-[#126631]",
};

const SIZE_CLASSES: Record<NonNullable<MagneticButtonProps["size"]>, string> = {
  sm: "px-5 py-2.5 text-xs sm:text-sm rounded-full",
  md: "px-6 py-3.5 text-sm rounded-full",
  lg: "px-7 py-4 text-sm sm:text-base rounded-full",
};

export function MagneticButton({
  children,
  variant = "cyan",
  size = "md",
  className,
  to,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  onClick,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.22);
    rawY.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const triggerRipple = (e: MouseEvent<HTMLElement>) => {
    if (!shouldReduceMotion) {
      const rect = e.currentTarget.getBoundingClientRect();
      const sizePx = Math.max(rect.width, rect.height) * 0.65;
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top, size: sizePx },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 680);
    }
    onClick?.(e);
  };

  const baseClass = cn(
    "relative overflow-hidden inline-flex items-center justify-center gap-2.5 font-semibold tracking-[0.01em] transition-all duration-200 select-none active:scale-[0.98]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    disabled && "opacity-60 pointer-events-none",
    className
  );

  const rippleNodes = ripples.map((r) => (
    <span
      key={r.id}
      className="btn-ripple"
      style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
      aria-hidden="true"
    />
  ));

  return (
    <motion.div
      ref={ref}
      style={{ x: shouldReduceMotion ? 0 : x, y: shouldReduceMotion ? 0 : y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("inline-flex", className?.includes("w-full") && "w-full")}
    >
      {to ? (
        <Link to={to} className={baseClass} onClick={triggerRipple} aria-label={ariaLabel} data-cursor="hover">
          <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
          {rippleNodes}
        </Link>
      ) : href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          className={baseClass}
          onClick={triggerRipple}
          aria-label={ariaLabel}
          data-cursor="hover"
        >
          <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
          {rippleNodes}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          className={baseClass}
          onClick={triggerRipple}
          aria-label={ariaLabel}
          data-cursor="hover"
        >
          <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
          {rippleNodes}
        </button>
      )}
    </motion.div>
  );
}
