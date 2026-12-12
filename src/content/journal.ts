export const journalCategories = [
  "Software Engineering",
  "Backend & APIs",
  "Security",
  "Research",
  "Artificial Intelligence",
  "Career & Learning",
] as const;

export type JournalCategory = (typeof journalCategories)[number];

export type JournalCover = {
  src: `/images/${string}`;
  alt: string;
  width: number;
  height: number;
};

type JournalMetadata = {
  slug: string;
  title: string;
  description: string;
  category: JournalCategory;
  tags: readonly string[];
  featured: boolean;
  readingMinutes: number;
  updatedAt?: string;
  coverImage?: JournalCover;
};

export type PublishedArticle = JournalMetadata & { draft: false; publishedAt: string };
export type JournalArticle = PublishedArticle | (JournalMetadata & { draft: true; publishedAt?: string });
