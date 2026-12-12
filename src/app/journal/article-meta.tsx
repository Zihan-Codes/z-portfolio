import type { JournalArticle } from "@/content/journal";
import styles from "./journal.module.css";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function ArticleMeta({ article, showUpdated = false }: { article: JournalArticle; showUpdated?: boolean }) {
  return (
    <ul className={styles.meta} aria-label="Publication details" role="list">
      <li className={styles.category}>{article.category}</li>
      {!article.draft && <li><time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time></li>}
      {showUpdated && !article.draft && article.updatedAt && (
        <li>Updated <time dateTime={article.updatedAt}>{dateFormat.format(new Date(article.updatedAt))}</time></li>
      )}
      <li>{article.readingMinutes} min read</li>
    </ul>
  );
}

export function ArticleTags({ tags }: { tags: readonly string[] }) {
  if (!tags.length) return null;
  return (
    <ul className={styles.tags} aria-label="Article tags" role="list">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}
