# Mohamed Zihan · Portfolio V2

A Next.js portfolio with project case studies, a journal, a printable resume, and a recruiter overview. Most routes are prerendered from typed local content. Client JavaScript handles navigation state, search, filters, themes, printing, and architecture controls.

## Local setup

Use Node.js 24.x and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. On Windows, use `npm.cmd` if PowerShell blocks the npm script launcher.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The build downloads fonts through `next/font`. If the build environment is offline, provide licensed local fonts and use `next/font/local`.

## Edit content

| Content | Source |
| --- | --- |
| Identity, homepage, and biography | `src/content/personal.ts`, `home.ts`, and `about.ts` |
| Education and employment | `src/content/education.ts` and `experience.ts` |
| Project previews and case studies | `src/content/projects.ts` and `architecture.ts` |
| Stack and learning interests | `src/content/skills.ts` |
| Journal entries | `src/content/journal.ts` |
| Public contact destinations | `src/content/socials.ts` |

Keep approved images under `public/images/` and reference their `/images/…` URLs in content. Add alt text and captions where applicable. Project and article slugs must be unique within their collections. Use lowercase, hyphen-separated slugs and reserve `unavailable` and `__unpublished__` for internal routing. The Journal lists published records by date and estimates reading time from the prose. Projects and article links, search, and the sitemap derive their entries from the same content records.

The HTML resume draws from the shared profile, employment, education and project records. To enable **Download PDF**, add the approved file as `public/documents/mohamed-zihan-resume.pdf` and rebuild. The print action works with the HTML resume.

## Environment and Vercel deployment

| Variable | Configuration |
| --- | --- |
| `SITE_URL` | Required for indexing and canonical URLs in production. Use the approved HTTPS origin, with no path, query, or fragment. |
| `GITHUB_USERNAME` | Optional verified GitHub login when the public GitHub profile is absent from `src/content/socials.ts`. |
| `GITHUB_TOKEN` | Optional server-only credential for GitHub's contribution calendar. Store it in the deployment environment or in an ignored local `.env.local` file. |

1. Import the repository into Vercel using the Next.js preset and the repository root. The manifest selects Node.js 24.x. Check the deployment settings against the [Vercel Node.js runtime documentation](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).
2. Configure the approved domain and set `SITE_URL` for the Production environment before building. Configure GitHub only if a verified account and token are available.
3. Deploy a Preview and smoke-test the routes, search, projects, resume, and contact links. Preview builds and builds without an approved origin emit noindex and exclude pages from the sitemap.
4. After approval, deploy to Production. Confirm that `/robots.txt` advertises `/sitemap.xml`, that sitemap URLs use the approved domain, and that page canonicals, the favicon, and `/social-card` resolve. Verify the optional PDF and GitHub activity when configured.

See [Progress](docs/PROGRESS.md) for verification results and [Content checklist](docs/CONTENT_CHECKLIST.md) for pending assets.
