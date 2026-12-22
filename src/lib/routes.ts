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

/* Design V2 of the two leased line pages; their V1 design is at routes.ill and routes.managedIll. */
export const v2Routes = { ill: "/v2/internet-leased-line", managedIll: "/v2/managed-internet-leased-line", wifi: "/v2/managed-office-wifi" } as const;

/* The V1 design has its own home and About page; every other page is shared. */
/* V2 hidden: V1 is served at "/" and "/about-us", so its links point there. Restore the line below to bring V2 back. */
// export const v1Routes = { ...routes, home: "/v1", about: "/v1/about-us" } as const;
export const v1Routes = routes;
export const isV1Path = (pathname: string) => pathname === "/v1" || pathname.startsWith("/v1/");

/* Pages still served by the "Coming soon" template. The ones below have their own files. */
const builtRoutes: string[] = [routes.home, routes.about, routes.contact, routes.ill, routes.managedIll, routes.wifi, routes.terms, routes.privacy, routes.sitemap, routes.blog];
export const routeSlugs = Object.values(routes).filter((route) => !builtRoutes.includes(route)).map((route) => route.slice(1));
