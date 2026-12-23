import type { Metadata } from "next";

/**
 * Page titles, keywords and meta descriptions, word for word from the client's SEO sheet
 * ("SEO - Page Title, Keywords, Decriptions"). Change them only from that sheet.
 */
export const seo = {
  home: {
    title: "Amitel | Business Internet & Network Solutions",
    keywords: ["business internet solutions", "internet leased line", "managed wifi", "managed leased line", "office network solutions", "network security solutions"],
    description: "Amitel provides business internet, internet leased lines, managed wifi, office networking and security solutions designed for your business.",
  },
  ill: {
    title: "Internet Leased Line for Business | Amitel",
    keywords: ["internet leased line", "business internet leased line", "dedicated internet connection", "dedicated internet for business", "enterprise internet"],
    description: "Get reliable internet leased line solutions for your business with dedicated bandwidth, symmetric speeds, static ip and dependable connectivity from Amitel.",
  },
  managedIll: {
    title: "Managed Leased Line Services for Business | Amitel",
    keywords: ["managed leased line", "managed internet leased line", "leased line management", "network monitoring services", "managed network services"],
    description: "Simplify your business connectivity with Amitel's managed leased line services, including network monitoring, performance management and technical support.",
  },
  wifi: {
    title: "Managed Office WiFi Solutions for Business | Amitel",
    keywords: ["managed wifi", "managed office wifi", "business wifi solutions", "office wifi management", "enterprise wifi solutions", "wifi network management"],
    description: "Get professionally managed office wifi with seamless coverage, centralised management, network monitoring and expert support from Amitel.",
  },
  network: {
    title: "Office Network Solutions for Businesses | Amitel",
    keywords: ["office network solutions", "business networking solutions", "office lan setup", "structured network cabling", "lan wan solutions", "network infrastructure"],
    description: "Build a reliable office network with Amitel. Get network design, structured cabling, lan and wan setup, router and switch configuration.",
  },
  security: {
    title: "Business Network Security & Firewall Solutions | Amitel",
    keywords: ["network security solutions", "business firewall solutions", "next generation firewall", "sd-wan solutions", "managed security services", "network threat protection"],
    description: "Protect your business network with Amitel's advanced firewall and sd-wan solutions, designed to improve network security, control access and protect business operations.",
  },
  contact: {
    title: "Contact Amitel | Business Internet & Network Solutions",
    keywords: ["contact amitel", "amitel contact details", "business internet enquiry", "internet leased line enquiry", "business network solutions"],
    description: "Get in touch with Amitel for business internet, internet leased line, managed wifi, office networking and security solutions. Talk to our experts today.",
  },
  privacy: {
    title: "Privacy Policy | Amitel",
    keywords: ["amitel privacy policy", "data privacy", "personal information protection", "website privacy policy"],
    description: "Read Amitel's privacy policy to understand how we collect, use and protect your personal information when you visit our website.",
  },
  blog: {
    title: "Business Internet & Networking Insights | Amitel Blog",
    keywords: ["business internet blog", "internet leased line", "business networking", "managed wifi", "network security", "sd-wan", "business connectivity"],
    description: "Explore Amitel's blog for insights, guides and updates on business internet, internet leased lines, managed wifi, networking and security solutions.",
  },
  sitemap: {
    title: "Sitemap | Amitel",
    keywords: ["amitel sitemap", "amitel website pages", "amitel website navigation"],
    description: "Explore the Amitel website sitemap to easily find information about our business internet, networking, managed wifi and security solutions.",
  },
} as const;

type SeoEntry = (typeof seo)[keyof typeof seo];

export const ogImage = { url: "/images/logo/amitel-wordmark.webp", width: 1200, height: 348, alt: "Amitel" };

/** Title, description and keywords of one page, also used for its link previews (Open Graph, X). */
export function pageMetadata(entry: SeoEntry, path: string): Metadata {
  return {
    title: entry.title,
    description: entry.description,
    keywords: [...entry.keywords],
    alternates: { canonical: path },
    openGraph: { title: entry.title, description: entry.description, url: path, siteName: "Amitel", locale: "en_IN", type: "website", images: [ogImage] },
    twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
  };
}
