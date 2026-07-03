"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function CTAButton({ href, children }: Props) {
  return (
    <Link
      href={href}
      className="
      group
      inline-flex
      items-center
      gap-3
      rounded-full
      bg-white
      text-black
      px-6
      py-3
      font-semibold
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-[0_0_40px_rgba(255,255,255,.25)]
      "
    >
      {children}

      <ArrowRight size={18} className="transition group-hover:translate-x-1" />
    </Link>
  );
}
