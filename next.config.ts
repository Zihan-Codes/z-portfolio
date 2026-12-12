import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { loadPublishedSources } from "./src/lib/journal-source";

function generateJournalArtifacts() {
  const journalSources = loadPublishedSources();
  const generatedDirectory = join(process.cwd(), ".generated");
  mkdirSync(generatedDirectory, { recursive: true });

  const artifacts = {
    "journal-index.json": journalSources.map(({ article }) => article),
    "journal-bodies.json": Object.fromEntries(journalSources.map(({ article, body }) => [article.slug, body])),
  };

  for (const [name, value] of Object.entries(artifacts)) {
    const path = join(generatedDirectory, name);
    const contents = JSON.stringify(value);
    if (!existsSync(path) || readFileSync(path, "utf8") !== contents) writeFileSync(path, contents);
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingExcludes: {
    // Production reads generated published JSON rather than source MDX.
    "/*": ["./src/content/journal/**/*.mdx"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) generateJournalArtifacts();
  return nextConfig;
}
