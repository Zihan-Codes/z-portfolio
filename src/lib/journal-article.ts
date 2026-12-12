import "server-only";
import { evaluate } from "@mdx-js/mdx";
import GithubSlugger from "github-slugger";
import type { Element, Root, RootContent } from "hast";
import type { LanguageFn } from "highlight.js";
import http from "highlight.js/lib/languages/http";
import { common } from "lowlight";
import { cache } from "react";
import * as runtime from "react/jsx-runtime";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import journalBodies from "../../.generated/journal-bodies.json";
import { getPublishedArticles } from "./journal";
import { readJournalSource } from "./journal-source";

export type JournalHeading = { id: string; title: string; depth: number };

export const getArticleSource = cache((slug: string) => {
  if (process.env.NODE_ENV === "development") return readJournalSource(slug);
  const article = getPublishedArticles().find((candidate) => candidate.slug === slug);
  const bodies: Readonly<Partial<Record<string, string>>> = journalBodies;
  const body = bodies[slug];
  return article && typeof body === "string" ? { article, body } : undefined;
});

function headingText(node: RootContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") {
    if (node.tagName === "img") return String(node.properties.alt ?? "");
    return node.children.map(headingText).join("");
  }
  return "";
}

const httpWithEndpointExamples: LanguageFn = (hljs) => {
  const language = http(hljs);
  return {
    ...language,
    contains: [
      {
        match: [/^(?:GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS|CONNECT|TRACE)/, /[ \t]+/, /\/\S*(?=[ \t]*$)/],
        scope: { 1: "keyword", 3: "string" },
      },
      ...language.contains,
    ],
  };
};

export async function compileArticle(body: string) {
  const headings: JournalHeading[] = [];
  const slugger = new GithubSlugger();

  function collectHeadings() {
    return (tree: Root) => {
      function visit(node: Root | Element) {
        for (const child of node.children) {
          if (child.type !== "element") continue;
          if (/^h[2-4]$/.test(child.tagName)) {
            const title = headingText(child).trim();
            if (title) {
              const id = `section-${slugger.slug(title)}`;
              child.properties.id = id;
              headings.push({ id, title, depth: Number(child.tagName.slice(1)) });
            }
          }
          visit(child);
        }
      }
      visit(tree);
    };
  }

  // Input is trusted, repository-owned MDX only.
  const { default: Content } = await evaluate(body, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [collectHeadings, rehypeKatex, [rehypeHighlight, { languages: { ...common, http: httpWithEndpointExamples }, plainText: ["text"], ignoreMissing: true }]],
  });

  return { Content, headings };
}
