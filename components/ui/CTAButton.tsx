import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "compact";
  className?: string;
  showArrow?: boolean;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  className,
  showArrow = true,
}: Props) {
  const variants = {
    primary:
      "bg-paper text-ink hover:bg-zinc-200 px-6 py-3 text-sm font-medium",
    secondary:
      "border border-white/15 bg-white/[0.02] text-paper hover:border-white/30 hover:bg-white/[0.06] px-6 py-3 text-sm font-medium",
    compact:
      "bg-paper text-ink hover:bg-zinc-200 px-4 py-2 text-[13px] font-medium",
  };

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 whitespace-nowrap",
        variants[variant],
        className
      )}
    >
      {children}
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
