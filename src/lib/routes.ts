export const routes = {
  home: "/",
  about: "/about-us",
  ill: "/internet-leased-line",
  managedIll: "/managed-internet-leased-line",
  wifi: "/managed-office-wifi",
  network: "/office-network-solution",
  security: "/security-solution",
  blog: "/blog",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
  sitemap: "/sitemap",
} as const;

/** The address without the "/" that the hosting adds at the end, so it can be compared with routes. */
export const plainPath = (pathname: string) => pathname.replace(/(.)\/$/, "$1");
