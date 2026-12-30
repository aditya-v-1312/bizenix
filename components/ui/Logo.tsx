"use client";

import Link from "next/link";

interface LogoProps {
  showDescriptor?: boolean;
}

export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Faceted geometric B silhouette faithful to the BIZENIX mark */}
      <path
        d="M22 4H42L58 28H40L32 14L24 28H6L22 4Z"
        fill="#A78BFA"
      />
      <path
        d="M40 28H50L38 40L50 52H40L28 40L40 28Z"
        fill="#7C3AED"
      />
      <path
        d="M6 52H24L32 66L40 52H58L42 76H22L6 52Z"
        fill="#8B5CF6"
      />
    </svg>
  );
}

export default function Logo({ showDescriptor = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 select-none focus-visible:outline-offset-4"
      aria-label="BIZENIX home"
    >
      <BrandMark className="h-7 w-auto transition-transform duration-300 group-hover:scale-105" />
      <div className="leading-none">
        <span className="font-display text-[17px] font-semibold tracking-[0.12em] text-paper">
          BIZENIX
        </span>
        {showDescriptor && (
          <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-mute2">
            Intelligent Systems
          </span>
        )}
      </div>
    </Link>
  );
}
