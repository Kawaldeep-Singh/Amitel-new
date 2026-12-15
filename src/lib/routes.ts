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

/* The V1 design has its own home and About page; every other page is shared. */
export const v1Routes = { ...routes, home: "/v1", about: "/v1/about-us" } as const;
export const isV1Path = (pathname: string) => pathname === "/v1" || pathname.startsWith("/v1/");

/* Pages still served by the "Coming soon" template. Home and About have their own files. */
export const routeSlugs = Object.values(routes).filter((route) => route !== routes.home && route !== routes.about).map((route) => route.slice(1));
