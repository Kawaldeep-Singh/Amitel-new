import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora, JetBrains_Mono } from "next/font/google";
import { v2Serif } from "@/components/v2/fonts";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { QuoteModal } from "@/components/layout/QuoteModal";
import { companyName, contact, socials } from "@/data/home";
import { ogImage, seo } from "@/data/seo";

const display = Sora({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const body = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap", preload: false });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.amitel.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.home.title,
  description: seo.home.description,
  keywords: [...seo.home.keywords],
  openGraph: {
    title: seo.home.title,
    description: seo.home.description,
    url: siteUrl,
    siteName: "Amitel",
    locale: "en_IN",
    type: "website",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: seo.home.title, description: seo.home.description },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: companyName,
      url: siteUrl,
      logo: `${siteUrl}/images/logo/amitel-wordmark.webp`,
      sameAs: socials.map((social) => social.href),
    },
    {
      "@type": "LocalBusiness",
      name: companyName,
      url: siteUrl,
      image: `${siteUrl}/images/logo/amitel-wordmark.webp`,
      telephone: "+91 7678209090",
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "C25, 1st Floor, C Block, Sector 8",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 28.5939714, longitude: 77.3245186 },
      openingHours: "Mo-Su 00:00-23:59",
      sameAs: socials.map((social) => social.href),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${v2Serif.variable}`}>
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only z-[100] rounded-lg bg-white px-4 py-3 text-amitel-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <SmoothScroll>{children}</SmoothScroll>
        <QuoteModal />
      </body>
    </html>
  );
}
