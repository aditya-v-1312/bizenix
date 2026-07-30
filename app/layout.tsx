import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Loader from "@/components/layout/Loader";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const SITE_URL = "https://bizenix.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BIZENIX — Building Digital Businesses.",
    template: "%s — BIZENIX",
  },
  description:
    "BIZENIX is a digital growth studio helping startups, businesses and entrepreneurs build their online presence through websites, branding, digital marketing, and AI automation.",
  keywords: [
    "BIZENIX",
    "digital agency",
    "web development",
    "brand identity",
    "digital marketing",
    "AI automation",
    "UI/UX design",
  ],
  authors: [{ name: "BIZENIX" }],
  creator: "Aditya Chandiramani",
  publisher: "BIZENIX",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "BIZENIX — Building Digital Businesses.",
    description:
      "We design, build and grow digital experiences through websites, branding, marketing and AI.",
    siteName: "BIZENIX",
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "BIZENIX" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BIZENIX — Building Digital Businesses.",
    description:
      "We design, build and grow digital experiences through websites, branding, marketing and AI.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body bg-ink text-paper antialiased">
        <Loader />

        <Navbar />

        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>

        <Analytics />
      </body>
    </html>
  );
}
