# Initial release audit

12 December 2026. The audit ran against local Next.js production builds. No deployment, push, or merge was performed.

## Checks passed

| Area | Verification |
| --- | --- |
| Routes and assets | Loaded the 18 sitemap pages, including all seven project details and both published articles. Checked 20 distinct internal destinations plus article and page fragment targets, the legacy Companion redirect, invalid project and Journal slugs, and the production draft 404. All rendered images decoded and had alt attributes, including empty alt text on decorative images. |
| Projects and Journal | Exercised all project filters, Journal search, category filtering, the no-results state, and the featured article. The REST article rendered 17 code blocks, two tables, and 13 contents links. The OOP article rendered 13 code blocks, three tables, and 23 contents links. Tested desktop and mobile contents navigation and verified copied code and article URLs against the clipboard. |
| Navigation and themes | Exercised desktop, mobile bottom navigation, the More dialog, Ctrl+K and Meta+K search, arrow-key selection, Enter, Escape, and draft exclusion from search. Verified Light, Dark, and System, including persistence on reload and a system preference change. |
| Responsive and accessible layout | Checked 320, 375, 430, 768, 1024, 1440, and 1920 CSS pixels across all public pages in both themes. Found no page-level horizontal overflow, broken image requests, browser errors, or hydration warnings in that sweep. Automated axe WCAG 2.1 A/AA checks reported no violations at desktop width in either theme. Chrome automation also exercised keyboard navigation, focus, and modal behavior. |
| Resume and Contact | The Resume page downloaded the exact supplied PDF. The Recruiter page links to the same file. Print opened from the Resume action and Chrome generated a PDF in both themes with site chrome, Quick Contact, and resume actions hidden. The Contact cards and Quick Contact use the confirmed mailto, tel, and WhatsApp destinations. Verified the WhatsApp redirect preserved the draft message. Tested Quick Contact keyboard focus and dismissal, outside dismissal, modal stacking, and a simulated mobile safe-area inset. No message or call was placed. |
| GitHub | The public provider returned data without a token. Chrome verified 12-, 16-, and 24-week ranges and recalculated totals, including touch selection of a zero-count day, and opened details without resizing the grid. Simulated provider/cache tests covered successful GraphQL, invalid-token fallback, suppression of private-only counts, retained and expired cache entries, incomplete data, and both providers failing. Live authenticated GraphQL and hosted cache retention were outside the audit. |
| Search and SEO metadata | Checked titles, descriptions, canonicals and Open Graph fields for all public pages using a local test origin. The 1200 × 630 share card, SVG icon, ICO and 180 × 180 Apple icon loaded. The local production build served an 18-URL sitemap and advertised it in robots.txt. A separate local Preview build emitted noindex and disallow rules and served an empty sitemap. The draft body was absent from production JavaScript. Runtime package traces were checked separately. |
| Quality and security | Lint, route type generation, TypeScript, production build on Node.js 24.24.0 and whitespace checks passed. npm reported zero known production dependency vulnerabilities. A targeted scan of the working tree and generated client bundles found no exposed keys or tokens. No tracked environment file was found. These were targeted checks and an automated scan. |

## Issues identified and fixed

- **Quick Contact keyboard timing.** Immediate Tab after opening could skip the links while CSS was changing visibility. The panel now uses the existing inert state for focus and hit testing, and animates only opacity and position. The immediate Tab and Escape tests passed after the fix.
- **Draft packaging.** Next.js file tracing listed journal source MDX, including the draft, as runtime dependencies even though production routes only read generated published records. Production tracing now excludes the raw MDX. The source stays available to local development and the build step.
- **External links.** GitHub, WhatsApp and all 13 Journal reference URLs responded successfully. Laravel documentation links redirect to their current paths. LinkedIn blocked the automated request (HTTP 999). The same profile was independently located on LinkedIn's Sri Lanka host. Verify the exact linked URL in a normal browser session before release.
- **Legacy domain.** The only source reference to `zihan.lk` is the intentional guard that rejects it as a canonical origin. No active site links or metadata use it.
- **Asset weight.** The About PNG and homepage portrait originals are approximately 9.1 MB and 7.1 MB. The interest illustrations are approximately 3 MB each. Normal page views load optimized variants through Next.js Image. Sample WebP responses across the five photographs and illustrations were approximately 7–113 KB. The downloadable PDF is approximately 4 MB.
- **Unused assets and dependencies.** The older `hyperledger-fabric.svg` and redundant root-level brand SVGs such as `react.svg`, `php.svg` and `mysql.svg` appear unused by the current icon registry. Keep cleanup separate until any direct public URLs have been reviewed. The checked highlighting, Tailwind, and shadcn dependencies have active imports. No direct production dependency was conclusively identified as unused.

## Release gates and Vercel settings

- Choose the approved HTTPS domain and set `SITE_URL` in Vercel **Production** before building. Without it the site serves the portfolio with indexing disabled and omits canonicals and public sitemap entries. `GITHUB_TOKEN` is optional and server-only. Keep it unset for a token-free release or add it as a sensitive server environment variable if GraphQL is needed.
- Use Vercel's **Next.js** framework preset, this repository as the root, **Node.js 24.x**, and the committed npm lockfile. Keep the default build and output handling. The app requires a Next.js runtime for Image Optimization, Proxy routing, and cache behavior. Keep Vercel's system environment variables available so `VERCEL_ENV` distinguishes Preview and Production.
- Make sure the full reviewed working tree, including the new public assets and the approved CV PDF, is in the branch selected for release. Vercel builds the branch, so local-only files would otherwise be missing.
- Run a smoke test on Vercel Preview after release approval. Verify public profile destinations from a normal browser and confirm the GitHub card and optimized images in the hosted environment. Verify canonical and sitemap URLs with the approved domain before opening production indexing. Local checks cannot verify Vercel project settings, domain ownership, DNS, hosted cache behavior, or real-device app handoff.

## Optional follow-up

- Right-size the largest source photographs and illustrations while retaining the originals separately.
- Remove confirmed unused SVG assets after checking for public consumers.
- Add a real-device Safari and Android pass for safe-area layout, print and native app handoff, and a screen-reader pass for the search dialog, articles, contribution calendar and Quick Contact.

Vercel references for the [Next.js preset](https://vercel.com/docs/frameworks/full-stack/nextjs), [build settings](https://vercel.com/docs/builds/configure-a-build), [Node.js runtime](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), and [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).
