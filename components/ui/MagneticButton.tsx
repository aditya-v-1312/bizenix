"use client";

import { useRef, useState, MouseEvent, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
  onClick?: () => void;
  href?: string;
}

/**
 * A button that gently pulls toward the cursor within its bounds, then
 * springs back on leave. Strength is intentionally subtle — this is a
 * premium detail, not a party trick.
 */
export default function MagneticButton({
  children,
  className,
  variant = "primary",
  onClick,
  href,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.35, y: y * 0.35 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium tracking-wide transition-colors duration-300 overflow-hidden group";

  const styles =
    variant === "primary"
      ? "bg-violet text-white hover:shadow-glow"
      : "border border-white/15 text-paper hover:border-white/30 bg-white/[0.02]";

  const Comp = href ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.2 }}
      className="inline-block"
    >
      <Comp
        {...(href ? { href } : { onClick, type: "button" })}
        className={cn(base, styles, className)}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 -z-10 bg-gradient-to-r from-violet to-violet-bright opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        )}
        {children}
      </Comp>
    </motion.div>
  );
}
