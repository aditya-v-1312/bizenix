"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({ href, children }: Props) {
  const pathname = usePathname();
  const isAnchor = href.startsWith("/#");
  const active = !isAnchor && pathname === href;

  return (
    <Link
      href={href}
      className={`relative py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
        active ? "text-paper" : "text-mute hover:text-paper"
      }`}
    >
      {children}
      {active && (
        <span className="absolute inset-x-0 -bottom-0.5 h-px bg-violet-bright" />
      )}
    </Link>
  );
}
