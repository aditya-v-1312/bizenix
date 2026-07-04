"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-16 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <h2 className="text-3xl font-black">BIZENIX</h2>

            <p className="mt-6 leading-8 text-zinc-400">
              Building Digital Businesses.
              <br />
              Helping startups, businesses and entrepreneurs establish a
              powerful digital presence.
            </p>
          </div>

          {/* Navigation */}

          <div>
            <h3 className="font-semibold text-lg">Navigation</h3>

            <div className="mt-6 flex flex-col gap-4 text-zinc-400">
              <Link href="/">Home</Link>

              <Link href="/services">Services</Link>

              <Link href="/founder">Founder</Link>

              <Link href="/contact">Contact</Link>
            </div>
          </div>

          {/* Services */}

          <div>
            <h3 className="font-semibold text-lg">Services</h3>

            <div className="mt-6 flex flex-col gap-4 text-zinc-400">
              <Link href="/web-development">Web Development</Link>

              <Link href="/branding">Branding</Link>

              <Link href="/digital-marketing">Digital Marketing</Link>

              <Link href="/ai-automation">AI Automation</Link>

              <Link href="/business-analytics">Business Analytics</Link>

              <Link href="/growth-strategy">Growth Strategy</Link>
            </div>
          </div>

          {/* Contact */}

          <div>
            <h3 className="font-semibold text-lg">Contact</h3>

            <div className="mt-6 space-y-4 text-zinc-400">
              <p>aditya@bizenix.in</p>

              <p>Vadodara, Gujarat</p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-medium text-white"
              >
                Start a Project
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-zinc-500 md:flex-row">
          <p>© {year} BIZENIX. All rights reserved.</p>

          <p>
            Designed & Developed by{" "}
            <span className="font-semibold text-white">BIZENIX</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
