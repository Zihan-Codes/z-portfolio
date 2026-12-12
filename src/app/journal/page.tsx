import { BookOpen } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { getPublishedArticles } from "@/lib/journal";
import { pageMetadata } from "@/lib/site-metadata";
import { JournalList } from "./journal-list";
import styles from "./journal.module.css";

const description = "Engineering notes, research and lessons from learning.";

export const metadata = pageMetadata("/journal", "Journal", description);

export default function JournalPage() {
  const articles = getPublishedArticles();

  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Journal">{description}</EditorialHeader>
      {articles.length ? <JournalList articles={articles} /> : (
        <div className={styles.empty}>
          <BookOpen aria-hidden="true" size={24} />
          <h2 className={editorial.sectionTitle}>No articles published yet</h2>
        </div>
      )}
    </div>
  );
}
