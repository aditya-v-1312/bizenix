"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import CTAButton from "@/components/ui/CTAButton";
import { NAV_LINKS } from "./Navbar";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-4 z-50 rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-paper transition hover:border-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-col divide-y divide-white/[0.06]">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="py-4 text-lg font-medium text-paper transition hover:text-violet-bright"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 pt-2" onClick={onClose}>
              <CTAButton href="/contact" className="w-full py-3.5">
                Start a Project
              </CTAButton>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
