import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/journal";
import { projects } from "@/content/projects";
import { links, recruiter, resume } from "@/lib/navigation";
import { indexable, siteOrigin } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !siteOrigin) return [];

  return [
    ...[...links, resume, recruiter].map(({ href }) => ({ url: new URL(href, siteOrigin).href })),
    ...projects.map(({ slug }) => ({ url: new URL(`/projects/${slug}`, siteOrigin).href })),
    ...getPublishedArticles().map(({ slug, publishedAt, updatedAt }) => ({
      url: new URL(`/journal/${slug}`, siteOrigin).href,
      lastModified: updatedAt ?? publishedAt,
    })),
  ];
}
