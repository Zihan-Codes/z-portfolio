import { readingMinutes, type JournalArticle } from "@/content/journal";
import styles from "./journal.module.css";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function ArticleMeta({ article }: { article: JournalArticle }) {
  return (
    <ul className={styles.meta} aria-label="Publication details" role="list">
      <li className={styles.category}>{article.category}</li>
      <li><time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time></li>
      <li>{readingMinutes(article)} min read</li>
    </ul>
  );
}
