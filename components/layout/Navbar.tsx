"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import Logo from "@/components/ui/Logo";
import NavLink from "@/components/ui/NavLink";
import CTAButton from "@/components/ui/CTAButton";
import { TrackedLink } from "@/components/ui/TrackedLink";
import MobileMenu from "./MobileMenu";

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/portfolio" },
  { label: "Vision", href: "/#vision" },
  { label: "Founder", href: "/founder" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ink/85 backdrop-blur-md border-b border-white/[0.08] py-3.5"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <Logo />

          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <CTAButton
              href="/contact"
              variant="compact"
              trackingLocation="navbar_desktop"
            >
              Start a Project
            </CTAButton>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <TrackedLink
              href="/contact"
              eventName="cta_click"
              eventParams={{
                cta_label: "Enquire",
                cta_location: "navbar_mobile",
                destination: "/contact",
              }}
              className="inline-flex items-center justify-center rounded-full bg-paper px-3.5 py-2 text-xs font-medium text-ink transition hover:bg-zinc-200 whitespace-nowrap"
            >
              Enquire
            </TrackedLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-paper transition hover:border-white/25"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
