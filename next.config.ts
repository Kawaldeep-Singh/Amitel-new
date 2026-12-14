import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* The current design (V2) is the home page; /v2 links land on "/". The old V2 design now lives at /v3. */
  redirects() {
    return [{ source: "/v2", destination: "/", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
