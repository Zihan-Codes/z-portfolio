"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import editorial from "@/components/portfolio/editorial.module.css";
import { journalCategories, type PublishedArticle } from "@/content/journal";
import { ArticleMeta, ArticleTags } from "./article-meta";
import styles from "./journal.module.css";

function JournalArticleCard({ article, featured }: { article: PublishedArticle; featured?: boolean }) {
  return (
    <article className={styles.articleCard} data-featured={featured || undefined}>
      {featured && <p className={`${editorial.label} ${styles.featuredLabel}`}>Featured article</p>}
      <ArticleMeta article={article} />
      <h2 className={styles.itemTitle}>{article.title}</h2>
      <p className={editorial.muted}>{article.description}</p>
      <ArticleTags tags={article.tags} />
      <Link href={`/journal/${article.slug}`} className={styles.itemLink} aria-label={`Read article: ${article.title}`}>
        Read article <ArrowUpRight aria-hidden="true" size={16} />
      </Link>
    </article>
  );
}

export function JournalList({ articles }: { articles: readonly PublishedArticle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = journalCategories.filter((name) => articles.some((article) => article.category === name));
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = articles.filter((article) => {
    const text = [article.title, article.description, article.category, ...article.tags].join(" ").toLowerCase();
    return (!category || article.category === category) && terms.every((term) => text.includes(term));
  });
  const featured = visible.find((article) => article.featured);
  const remaining = visible.filter(({ slug }) => slug !== featured?.slug);

  return (
    <div className={styles.listing}>
      <div className={styles.filters}>
        <label>
          <span>Search articles</span>
          <span className={styles.searchField}>
            <Search size={17} aria-hidden="true" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </span>
        </label>
        <label>
          <span>Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p className={styles.resultCount} role="status">
        {terms.length || category ? `${visible.length} of ` : ""}{articles.length} published {articles.length === 1 ? "article" : "articles"}
      </p>
      {!!visible.length && (
        <ul className={styles.list} role="list">
          {featured && <li key={featured.slug}><JournalArticleCard article={featured} featured /></li>}
          {remaining.map((article) => <li key={article.slug}><JournalArticleCard article={article} /></li>)}
        </ul>
      )}
      {!visible.length && (
        <p className={styles.empty}>No articles match your search. Try another term or category.</p>
      )}
    </div>
  );
}
