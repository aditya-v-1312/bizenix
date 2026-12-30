import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[85vh] flex items-center justify-center bg-ink text-paper px-6 pt-24">
      <div className="max-w-lg text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-bright">
          Error 404
        </p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tighter2">
          This page could not be found.
        </h1>
        <p className="mt-4 text-mute leading-relaxed">
          The address may have moved or no longer exists. Return to the homepage
          or explore what BIZENIX builds today.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-paper transition hover:border-white/30 hover:bg-white/[0.04]"
          >
            Explore Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
