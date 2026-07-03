"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface LogoProps {
  showText?: boolean;
}

export default function Logo({ showText = true }: LogoProps) {
  return (
    <Link href="/" className="group flex items-center gap-3 select-none">
      <motion.div
        whileHover={{
          rotate: 8,
          scale: 1.08,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 15,
        }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full bg-purple-500/30 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

        <Image
          src="/logo.png"
          alt="BIZENIX"
          width={46}
          height={46}
          priority
          className="relative z-10"
        />
      </motion.div>

      {showText && (
        <div className="leading-tight">
          <h2 className="text-lg font-black tracking-wide text-white">
            BIZENIX
          </h2>

          <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-500">
            Digital Growth Studio
          </p>
        </div>
      )}
    </Link>
  );
}
