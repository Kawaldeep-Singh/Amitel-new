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

/* Design V2 of the home page (new hero) and the service pages; the V1 design of each is at the same key in routes. */
export const v2Routes = { home: "/v2", ill: "/v2/internet-leased-line", managedIll: "/v2/managed-internet-leased-line", wifi: "/v2/managed-office-wifi" } as const;

/* The V1 design has its own home and About page; every other page is shared. */
/* V2 hidden: V1 is served at "/" and "/about-us", so its links point there. Restore the line below to bring V2 back. */
// export const v1Routes = { ...routes, home: "/v1", about: "/v1/about-us" } as const;
export const v1Routes = routes;
export const isV1Path = (pathname: string) => pathname === "/v1" || pathname.startsWith("/v1/");

/* Every page is built, so the "Coming soon" template is parked in src/app/_coming-soon and is not served.
   To hold a page back again: put "_" before its folder name, take it out of this list, and rename _coming-soon to [slug].
   Do not rename it while the list is complete: Next.js fails the build when a dynamic route has no pages. */
const builtRoutes: string[] = [routes.home, routes.about, routes.contact, routes.ill, routes.managedIll, routes.wifi, routes.network, routes.security, routes.terms, routes.privacy, routes.sitemap, routes.blog];
export const routeSlugs = Object.values(routes).filter((route) => !builtRoutes.includes(route)).map((route) => route.slice(1));
