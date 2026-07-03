"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import CTAButton from "@/components/ui/CTAButton";

interface Props {
  open: boolean;
  onClose: () => void;
}

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Meet the Founder", href: "/founder" },
  { label: "Contact", href: "/contact" },
];

export default function MobileMenu({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-lg z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-x-4 top-4 rounded-3xl border border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl p-8 z-50"
          >
            <div className="flex justify-between items-center mb-10">
              <Logo />

              <button onClick={onClose}>
                <X className="text-white" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {links.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="text-2xl text-white hover:text-purple-400 transition"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <CTAButton href="/contact">Start a Project</CTAButton>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
