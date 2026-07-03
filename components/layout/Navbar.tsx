"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import Logo from "@/components/ui/Logo";
import NavLink from "@/components/ui/NavLink";
import CTAButton from "@/components/ui/CTAButton";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`
        fixed
        top-0
        left-0
        right-0
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Logo />

          {/* Desktop */}

          <nav className="hidden lg:flex items-center gap-10">
            <NavLink href="/">Home</NavLink>

            <NavLink href="/services">Services</NavLink>

            <NavLink href="/founder">Meet the Founder</NavLink>

            <NavLink href="/contact">Contact</NavLink>
          </nav>

          <div className="hidden lg:block">
            <CTAButton href="/contact">Start a Project</CTAButton>
          </div>

          {/* Mobile */}

          <button onClick={() => setOpen(true)} className="lg:hidden">
            <Menu className="text-white" />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
