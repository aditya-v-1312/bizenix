"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";

/**
 * The hero's signature visual: a technical blueprint grid that draws
 * itself in stroke-by-stroke on load (echoing "building"), with two
 * soft violet orbs that drift and lean toward the cursor.
 */
export default function HeroBackground() {
  const svgRef = useRef<SVGSVGElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 40, damping: 20 });
  const springY = useSpring(my, { stiffness: 40, damping: 20 });
  const orb1X = useTransform(springX, (v) => v * 30);
  const orb1Y = useTransform(springY, (v) => v * 30);
  const orb2X = useTransform(springX, (v) => v * -22);
  const orb2Y = useTransform(springY, (v) => v * -22);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (svgRef.current && !prefersReducedMotion) {
      const lines = svgRef.current.querySelectorAll<SVGLineElement>(".blueprint-line");
      lines.forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.to(lines, {
        strokeDashoffset: 0,
        duration: 2.2,
        ease: "power3.out",
        stagger: 0.015,
        delay: 0.2,
      });
    }

    function handlePointerMove(e: PointerEvent) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(nx);
      my.set(ny);
    }
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mx, my]);

  // Sparse blueprint grid — not a full mesh, drawn as discrete measured lines
  const cols = 13;
  const rows = 8;
  const spacingX = 100 / cols;
  const spacingY = 100 / rows;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base radial glow */}
      <div className="absolute inset-0 bg-radial-fade" />

      {/* Blueprint grid */}
      <svg
        ref={svgRef}
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {Array.from({ length: cols + 1 }).map((_, i) => (
          <line
            key={`v-${i}`}
            className="blueprint-line"
            x1={i * spacingX}
            y1="0"
            x2={i * spacingX}
            y2="100"
            stroke="#7C3AED"
            strokeWidth="0.06"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {Array.from({ length: rows + 1 }).map((_, i) => (
          <line
            key={`h-${i}`}
            className="blueprint-line"
            x1="0"
            y1={i * spacingY}
            x2="100"
            y2={i * spacingY}
            stroke="#7C3AED"
            strokeWidth="0.06"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* Glow orbs — react to cursor */}
      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute left-[15%] top-[20%] h-[380px] w-[380px] rounded-full bg-violet/30 blur-[110px]"
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute right-[10%] bottom-[15%] h-[320px] w-[320px] rounded-full bg-violet-bright/20 blur-[100px]"
      />

      {/* Vignette to keep edges premium-dark */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink" />
    </div>
  );
}
