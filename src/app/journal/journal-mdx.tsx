import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import { ArticleCopy } from "./article-copy";
import styles from "./journal.module.css";

export function JournalFigure({ src, alt, width, height, caption }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure className={styles.figure}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 720px, 100vw" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const journalComponents: MDXComponents = {
  Figure: JournalFigure,
  a: ({ href, ...props }: ComponentProps<"a">) =>
    href?.startsWith("/") && !href.startsWith("//") ? <Link href={href} {...props} /> : <a href={href} {...props} />,
  pre: ({ children, ...props }: ComponentProps<"pre">) => (
    <div className={styles.code} data-code-block>
      <div className={styles.codeActions}><ArticleCopy kind="code" /></div>
      <pre {...props} tabIndex={0} role="region" aria-label="Code example">{children}</pre>
    </div>
  ),
  table: (props: ComponentProps<"table">) => (
    <div tabIndex={0} role="region" aria-label="Article table" className={styles.tableScroll}><table {...props} /></div>
  ),
};

