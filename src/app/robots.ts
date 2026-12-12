import type { MetadataRoute } from "next";
import { indexable, siteOrigin } from "@/lib/site-metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(indexable ? { allow: "/" } : { disallow: "/" }) },
    sitemap: indexable ? `${siteOrigin}/sitemap.xml` : undefined,
  };
}
