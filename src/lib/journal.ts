import "server-only";
import journalIndex from "../../.generated/journal-index.json";
import { loadPublishedSources } from "./journal-source";
import type { PublishedArticle } from "@/content/journal";

export function getPublishedArticles(): readonly PublishedArticle[] {
  if (process.env.NODE_ENV === "development") return loadPublishedSources().map(({ article }) => article);
  return journalIndex as readonly PublishedArticle[];
}


export function relatedArticles(article: PublishedArticle) {
  const tags = new Set(article.tags.map((tag) => tag.toLowerCase()));
  return getPublishedArticles()
    .filter(({ slug }) => slug !== article.slug)
    .map((candidate) => ({
      candidate,
      score: Number(candidate.category === article.category) +
        candidate.tags.filter((tag) => tags.has(tag.toLowerCase())).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}
