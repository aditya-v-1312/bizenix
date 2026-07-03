"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
              ease: "easeInOut",
            },
          }}
        >
          {/* Purple Glow */}
          <motion.div
            className="absolute w-72 h-72 rounded-full bg-purple-600/20 blur-[120px]"
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.75,
              rotate: -180,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 360,
            }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/logo.png"
              alt="BIZENIX"
              width={140}
              height={140}
              priority
            />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
              duration: 0.8,
            }}
            className="mt-8 text-5xl font-black tracking-[0.25em] text-white"
          >
            BIZENIX
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1.2,
            }}
            className="mt-3 text-zinc-500 tracking-[0.35em] uppercase text-sm"
          >
            Building Digital Businesses
          </motion.p>

          {/* Loading Bar */}
          <div className="mt-10 w-48 h-[2px] bg-zinc-800 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-purple-500"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
