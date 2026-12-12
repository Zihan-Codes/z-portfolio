import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site-metadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { articles, findArticle } from "@/content/journal";
import { ArticleMeta } from "../article-meta";
import styles from "../journal.module.css";

type Props = PageProps<"/journal/[slug]">;

export function generateStaticParams() {
  // Cache Components needs a build-time sample even before the first article.
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: "__unpublished__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  return pageMetadata(`/journal/${article.slug}`, article.title, article.description, article.publishedAt);
}

export default async function ArticlePage({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  return (
    <div className={`site-container ${editorial.page}`}>
      <Link href="/journal" className={buttonVariants({ variant: "outline" })}>
        <ArrowLeft aria-hidden="true" /> All articles
      </Link>
      <article className={styles.article}>
        <EditorialHeader title={article.title}>{article.description}</EditorialHeader>
        <ArticleMeta article={article} />
        <div className={styles.prose}>
          {article.blocks.map((block, index) => {
            switch (block.type) {
              case "paragraph": return <p key={index}>{block.text}</p>;
              case "heading": return <h2 key={index}>{block.text}</h2>;
              case "list": return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
              case "code": return (
                <div className={styles.code} key={index}>
                  <p className={editorial.label}>{block.language}</p>
                  <pre tabIndex={0} role="region" aria-label={`${block.language} code example`}><code>{block.code}</code></pre>
                </div>
              );
              case "diagram": return (
                <figure key={index}>
                  <Image src={block.src} alt={block.alt} width={block.width} height={block.height}
                    sizes="(min-width: 768px) 720px, 100vw" />
                  {block.caption && <figcaption>{block.caption}</figcaption>}
                </figure>
              );
            }
          })}
        </div>
      </article>
    </div>
  );
}
