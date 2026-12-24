import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Plain HTML files for shared hosting (no Node.js there). The enquiry form is public/api/lead.php. */
  output: "export",
  trailingSlash: true,
  /* scripts/make-site.mjs prepares the images in exactly these widths: change both lists together. */
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts", imageSizes: [128, 256, 384], deviceSizes: [640, 828, 1200, 1600] },
  /* Vercel (the preview site) publishes the build without the images made by scripts/make-site.mjs: there the pages use the original files. */
  env: { ORIGINAL_IMAGES: process.env.VERCEL ? "1" : "" },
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
