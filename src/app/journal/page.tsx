import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { Card } from "@/components/ui/card";
import { articles } from "@/content/journal";
import { ArticleMeta } from "./article-meta";
import styles from "./journal.module.css";

export const metadata = pageMetadata("/journal", "Journal", "Engineering notes, research and lessons from learning.");

export default function JournalPage() {
  const published = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Journal">Engineering notes, research and lessons from learning.</EditorialHeader>
      {published.length ? (
        <ul className={styles.list} role="list">
          {published.map((article) => (
            <li key={article.slug}>
              <Card className={styles.item}>
                <ArticleMeta article={article} />
                <h2 className={editorial.sectionTitle}>
                  <Link href={`/journal/${article.slug}`} className={styles.itemLink}>
                    {article.title} <ArrowUpRight aria-hidden="true" size={18} />
                  </Link>
                </h2>
                <p className={editorial.muted}>{article.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <Card className={styles.empty}>
          <BookOpen aria-hidden="true" size={24} />
          <h2 className={editorial.sectionTitle}>No articles published yet</h2>
          <p className={editorial.muted}>Published writing will appear here.</p>
        </Card>
      )}
    </div>
  );
}
