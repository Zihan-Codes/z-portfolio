import type { MetadataRoute } from "next";
import { articles } from "@/content/journal";
import { projects } from "@/content/projects";
import { links, recruiter, resume } from "@/lib/navigation";
import { indexable, siteOrigin } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !siteOrigin) return [];

  return [
    ...[...links, resume, recruiter].map(({ href }) => ({ url: new URL(href, siteOrigin).href })),
    ...projects.map(({ slug }) => ({ url: new URL(`/projects/${slug}`, siteOrigin).href })),
    ...articles.map(({ slug }) => ({ url: new URL(`/journal/${slug}`, siteOrigin).href })),
  ];
}
