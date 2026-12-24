import type { ImageLoaderProps } from "next/image";

/** The hosting serves plain files only, so scripts/make-site.mjs prepares every image in the widths of next.config.ts as WebP. */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (process.env.NODE_ENV === "development" || !/^\/images\/.+\.(jpe?g|png|webp)$/.test(src)) return `${src}?w=${width}`;
  return `${src.replace(/^\/images\//, "/images/sized/").replace(/\.(\w+)$/, "-$1")}-${width}.webp`;
}
