import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { personal } from "@/content/personal";
import { getPublishedArticles, relatedArticles } from "@/lib/journal";
import { compileArticle, getArticleSource, type JournalHeading } from "@/lib/journal-article";
import { pageMetadata, siteOrigin } from "@/lib/site-metadata";
import { ArticleCopy } from "../article-copy";
import { ArticleMeta, ArticleTags } from "../article-meta";
import { JournalFigure, journalComponents } from "../journal-mdx";
import styles from "../journal.module.css";

type Props = PageProps<"/journal/[slug]">;

export function generateStaticParams() {
  const articles = getPublishedArticles();
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: "__unpublished__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const source = getArticleSource((await params).slug);
  if (!source) notFound();
  const { article } = source;
  if (article.draft) return { title: article.title, robots: { index: false, follow: false } };

  const metadata = pageMetadata(`/journal/${article.slug}`, article.title, article.description, article.publishedAt);
  const cover = article.coverImage;
  const images = cover && siteOrigin ? [{ ...cover, url: new URL(cover.src, siteOrigin) }] : undefined;
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [personal.name],
      section: article.category,
      tags: [...article.tags],
      ...(images && { images }),
    },
    twitter: images ? { ...metadata.twitter, card: "summary_large_image", images } : metadata.twitter,
  };
}

function Contents({ headings }: { headings: readonly JournalHeading[] }) {
  return (
    <nav aria-label="On this page">
      <ul className={styles.contentsList} role="list">
        {headings.map(({ id, title, depth }) => (
          <li key={id} data-depth={depth}><a href={`#${id}`}>{title}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export default function ArticlePage({ params }: Props) {
  return (
    <Suspense fallback={<p className={`site-container ${editorial.page}`}>Loading article…</p>}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: Pick<Props, "params">) {
  const source = getArticleSource((await params).slug);
  if (!source) notFound();
  const { article, body } = source;
  const { Content, headings } = await compileArticle(body);
  const related = article.draft ? [] : relatedArticles(article);

  return (
    <div className={`site-container ${editorial.page}`}>
      <article className={styles.article}>
        <div className={styles.articleActions}>
          <Link href="/journal" className={buttonVariants({ variant: "outline" })}>
            <ArrowLeft aria-hidden="true" /> Back to Journal
          </Link>
          {!article.draft && <ArticleCopy kind="link" />}
        </div>
        <EditorialHeader title={article.title}>{article.description}</EditorialHeader>
        <div className={styles.articleInfo}>
          <p>{article.draft ? "Draft preview" : <>By {personal.name}</>}</p>
          <ArticleMeta article={article} showUpdated />
          <ArticleTags tags={article.tags} />
        </div>
        {article.coverImage && <JournalFigure {...article.coverImage} />}
        <div className={headings.length ? styles.readingLayout : undefined}>
          {!!headings.length && (
            <details className={styles.mobileContents}>
              <summary>On this page</summary>
              <Contents headings={headings} />
            </details>
          )}
          <div className={styles.prose}><Content components={journalComponents} /></div>
          {!!headings.length && (
            <aside className={styles.desktopContents}>
              <h2>On this page</h2>
              <Contents headings={headings} />
            </aside>
          )}
        </div>
        {!!related.length && (
          <section className={styles.related} aria-labelledby="related-articles">
            <h2 id="related-articles" className={editorial.sectionTitle}>Related articles</h2>
            <ul role="list">
              {related.map(({ slug, title }) => (
                <li key={slug}><Link href={`/journal/${slug}`} className={styles.itemLink}>
                  {title} <ArrowUpRight size={16} aria-hidden="true" />
                </Link></li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
