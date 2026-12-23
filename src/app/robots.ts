import type { MetadataRoute } from "next";

/** Lets every crawler read the whole site. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
