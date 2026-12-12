type ArticleBlock =
  | { type: "paragraph" | "heading"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "code"; language: string; code: string }
  | { type: "diagram"; src: `/images/${string}`; alt: string; caption?: string; width: number; height: number };

export type JournalArticle = {
  slug: string;
  title: string;
  description: string;
  category: "Engineering" | "Research" | "Learning";
  publishedAt: `${number}-${number}-${number}`;
  blocks: readonly ArticleBlock[];
};

export const articles: readonly JournalArticle[] = [];

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function readingMinutes({ blocks }: JournalArticle) {
  const wordCount = blocks.reduce((total, block) => {
    if ("text" in block) return total + block.text.trim().split(/\s+/).filter(Boolean).length;
    if (block.type === "list") return total + block.items.join(" ").trim().split(/\s+/).filter(Boolean).length;
    return total;
  }, 0);

  return Math.max(1, Math.ceil(wordCount / 220));
}
