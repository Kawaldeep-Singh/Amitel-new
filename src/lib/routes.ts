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
} as const;

export const routeSlugs = Object.values(routes).filter((route) => route !== "/").map((route) => route.slice(1));
