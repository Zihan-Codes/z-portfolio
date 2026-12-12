import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { journalCategories, type JournalArticle, type JournalCover } from "../content/journal";

const directory = join(process.cwd(), "src", "content", "journal");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Source = { article: JournalArticle; body: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function date(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function cover(value: unknown): value is JournalCover {
  return isRecord(value) &&
    typeof value.src === "string" && /^\/images\/(?:[\w-]+\/)*[\w.-]+\.(?:avif|jpe?g|png|webp)$/i.test(value.src) &&
    typeof value.alt === "string" && value.alt.trim().length > 0 &&
    typeof value.width === "number" && Number.isSafeInteger(value.width) && value.width > 0 &&
    typeof value.height === "number" && Number.isSafeInteger(value.height) && value.height > 0;
}

function estimateReadingMinutes(body: string) {
  const prose = body
    .replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, "")
    .replace(/^~~~[^\n]*\n[\s\S]*?^~~~[ \t]*$/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "");
  return Math.max(1, Math.ceil((prose.match(/[\p{L}\p{N}]+/gu)?.length ?? 0) / 220));
}

export function readJournalSource(slug: string): Source | undefined {
  if (!slugPattern.test(slug) || slug === "unavailable") return undefined;
  const filename = `${slug}.mdx`;
  const path = join(directory, filename);
  if (!existsSync(path)) return undefined;

  const invalid = (message: string): never => {
    throw new Error(`Journal ${filename}: ${message}`);
  };

  const document = readFileSync(path, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/.exec(document);
  if (!match) return invalid("expected YAML frontmatter between --- lines");
  const [, yaml, body] = match;
  let attributes: unknown;
  try {
    attributes = parse(yaml);
  } catch {
    return invalid("could not parse YAML frontmatter");
  }
  if (!isRecord(attributes)) return invalid("frontmatter must be a mapping");

  const { title, description, category, tags, featured, draft, publishedAt, updatedAt, coverImage } = attributes;
  if (attributes.slug !== slug) return invalid("slug must match the filename");
  if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim()) {
    return invalid("title and description are required");
  }
  const validCategory = journalCategories.find((name) => name === category);
  if (!validCategory) return invalid(`category must be one of: ${journalCategories.join(", ")}`);
  if (!Array.isArray(tags) || !tags.every((tag): tag is string => typeof tag === "string" && tag.trim().length > 0)) {
    return invalid("tags must be a list of non-empty strings");
  }
  if (typeof featured !== "boolean" || typeof draft !== "boolean") return invalid("featured and draft must be booleans");
  if (publishedAt !== undefined && !date(publishedAt)) return invalid("publishedAt must be a real YYYY-MM-DD date");
  if (!draft && publishedAt === undefined) return invalid("publishedAt is required for published articles");
  if (updatedAt !== undefined && (!date(updatedAt) || (publishedAt !== undefined && updatedAt < publishedAt))) {
    return invalid("updatedAt must be a YYYY-MM-DD date on or after publication");
  }
  if (coverImage !== undefined && !cover(coverImage)) return invalid("coverImage needs an /images/ path, alt text and positive integer dimensions");
  if (!body.trim()) return invalid("article body is empty");

  const metadata = {
    slug, title: title.trim(), description: description.trim(), category: validCategory,
    tags: [...new Set(tags.map((tag) => tag.trim()))], featured, readingMinutes: estimateReadingMinutes(body),
    updatedAt, coverImage,
  };
  if (draft) return { article: { ...metadata, draft: true, publishedAt }, body };
  if (!publishedAt) return invalid("publishedAt is required for published articles");
  return { article: { ...metadata, draft: false, publishedAt }, body };
}

export function loadPublishedSources() {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .flatMap(({ name }) => {
      const source = readJournalSource(name.slice(0, -4));
      if (!source) throw new Error(`Journal ${name}: invalid or reserved slug`);
      return source.article.draft ? [] : [{ article: source.article, body: source.body }];
    })
    .sort((a, b) => b.article.publishedAt.localeCompare(a.article.publishedAt) || a.article.slug.localeCompare(b.article.slug));
}
