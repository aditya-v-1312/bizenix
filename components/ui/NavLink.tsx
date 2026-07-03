"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({ href, children }: Props) {
  const pathname = usePathname();

  const active = pathname === href;

  return (
    <Link href={href} className="relative py-2 text-sm font-medium">
      <span
        className={`transition ${
          active ? "text-white" : "text-zinc-400 hover:text-white"
        }`}
      >
        {children}
      </span>

      <motion.div
        layoutId="navbar-active"
        className={`
          absolute
          left-0
          right-0
          -bottom-1
          h-[2px]
          rounded-full
          bg-purple-500
          ${active ? "block" : "hidden"}
        `}
      />
    </Link>
  );
}
