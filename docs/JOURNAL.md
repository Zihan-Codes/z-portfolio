# Publishing in the Journal

Keep article source files in `src/content/journal/`. Each article uses one `.mdx` file named after its slug. The build collects published records automatically for the listing, article routes, command palette, and sitemap.

## Create an article

Create `src/content/journal/your-article-slug.mdx` with YAML frontmatter like this:

```mdx
---
title: "Your article title"
description: "A short summary for the listing and metadata."
slug: your-article-slug
category: Backend & APIs
tags:
  - APIs
  - Testing
featured: false
draft: true
---

## First section

Write your article here.
```

Required fields are `title`, `description`, `slug`, `category`, `tags`, `featured`, and `draft`. Keep tags as a YAML list. Use `tags: []` for an untagged article. Slugs must match their filename, contain lowercase letters, digits, and single hyphens, and avoid reserved routes. Publication dates use `YYYY-MM-DD`. Add `publishedAt` before publishing. `updatedAt` is optional and must be on or after the publication date. Reading time is estimated automatically from the body.

Available categories are Software Engineering, Backend & APIs, Security, Research, Artificial Intelligence, and Career & Learning. Set `featured: true` to make the article eligible for the featured slot. The newest matching featured article fills that slot.

An optional cover uses local images with explicit dimensions:

```yaml
coverImage:
  src: /images/journal/example.webp
  alt: "Describe what the image shows"
  width: 1200
  height: 630
```

## Write and preview

- Use Markdown headings starting at `##`. Headings through `####` appear in the generated table of contents. Use Markdown links, tables, and blockquotes as usual.
- Use fenced code blocks with a language such as `ts`, `bash`, or `sql`. A supported language is highlighted automatically. Code blocks also have a copy button.
- Use single dollar signs for inline equations and double dollar signs on their own lines for display equations.
- Put article images in `public/images/journal/`. Markdown image syntax works for simple images. Use the built-in MDX component for an optimized image and caption:

```mdx
<Figure
  src="/images/journal/request-flow.webp"
  alt="A diagram of the request flow"
  width={1200}
  height={630}
  caption="The request lifecycle."
/>
```

Run `npm run dev` and open `http://localhost:3000/journal/your-article-slug` directly to preview a draft. Refresh after editing. Drafts stay off the listing, command palette, and sitemap, and their routes return 404 on production builds and Vercel Preview deployments. `journal-rendering-check.mdx` is an internal rendering fixture and should remain a draft.

Use repository-authored MDX only. MDX can evaluate JSX and expressions during rendering.

## Publish or update

1. Check the title, summary, links, and image descriptions in the local preview. Add a `publishedAt` date and set `draft: false`.
2. Run `npm run lint`, `npm run typecheck`, and `npm run build`. To edit an existing article, keep the filename, slug, and `publishedAt` date, then add or change `updatedAt`.
3. Commit the MDX and its approved assets to GitHub. Vercel builds the files on the connected branch. A deployment from the configured production branch updates the public Journal, search index, and sitemap. Set `SITE_URL` to the approved production origin for canonical links and social metadata.
