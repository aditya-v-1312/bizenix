import type { Metadata, Viewport } from "next";
import Script from "next/script";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { GA_MEASUREMENT_ID, GTM_ID } from "@/lib/analytics";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "BIZENIX",
    "intelligent business technology company",
    "business website development",
    "website development India",
    "website development in Vadodara",
    "AI automation for businesses",
    "AI chatbots for businesses",
    "business process automation",
    "workflow automation",
    "custom web applications",
    "business intelligence solutions",
    "business automation in Vadodara",
    "AI automation services in Gujarat",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.founder.name,
  publisher: SITE.name,
  openGraph: {
    type: "website",
    url: SITE.url,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: `${SITE.descriptor} ${SITE.description}`,
    siteName: SITE.name,
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: `${SITE.descriptor} ${SITE.description}`,
    images: [DEFAULT_OG_IMAGE.url],
  },
  alternates: {
    canonical: "/",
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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      slogan: SITE.tagline,
      description: SITE.description,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE.url}/#logo`,
        url: `${SITE.url}/logo.png`,
        contentUrl: `${SITE.url}/logo.png`,
        width: 678,
        height: 516,
        caption: SITE.name,
      },
      sameAs: [SITE.instagram],
      founder: {
        "@id": `${SITE.url}/#founder`,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vadodara",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Vadodara" },
        { "@type": "State", name: "Gujarat" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        areaServed: ["IN", "Worldwide"],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#founder`,
      name: SITE.founder.name,
      jobTitle: SITE.founder.role,
      url: SITE.founder.portfolio,
      worksFor: {
        "@id": `${SITE.url}/#organization`,
      },
      sameAs: [SITE.founder.linkedin, SITE.founder.portfolio],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: {
        "@id": `${SITE.url}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {GTM_ID && (
          <Script id="gtm-loader" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-config" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });`}
            </Script>
          </>
        )}
      </head>
      <body className="font-body bg-ink text-paper antialiased min-h-screen flex flex-col">
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <SmoothScroll>
          <div className="flex-1">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
