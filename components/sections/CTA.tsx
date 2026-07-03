"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-44 bg-black">
      {/* Massive Background Logo */}

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 3, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="opacity-[0.04]"
        >
          <Image
            src="/logo.png"
            alt="BIZENIX"
            width={900}
            height={900}
            priority
          />
        </motion.div>
      </div>

      {/* Purple Glow */}

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-purple-600/10 blur-[220px] rounded-full" />

      {/* Content */}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="uppercase tracking-[0.35em] text-purple-400 mb-6"
        >
          Start Your Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight"
        >
          Ready to Build
          <span className="block text-purple-400">Something Exceptional?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-xl leading-relaxed mt-10 max-w-3xl mx-auto"
        >
          Whether you're launching a startup, redesigning your business or
          creating your next big idea, BIZENIX is ready to turn your vision into
          a premium digital experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="flex flex-col md:flex-row justify-center gap-6 mt-14"
        >
          <Link
            href="mailto:hello@bizenix.in"
            className="
            group
            inline-flex
            items-center
            justify-center
            gap-3
            rounded-full
            bg-white
            text-black
            font-semibold
            px-10
            py-5
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_0_45px_rgba(255,255,255,.3)]
            "
          >
            Start Your Project
            <ArrowRight
              className="group-hover:translate-x-1 transition"
              size={18}
            />
          </Link>

          <Link
            href="/founder"
            className="
            rounded-full
            border
            border-white/15
            px-10
            py-5
            text-white
            transition-all
            duration-300
            hover:border-purple-500
            hover:bg-white/5
            "
          >
            Meet The Founder
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
