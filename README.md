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
| Journal entries | `src/content/journal/*.mdx` · [Publishing in the Journal](docs/JOURNAL.md) |
| Public contact destinations | `src/content/socials.ts` |

Keep approved images under `public/images/` and reference their `/images/…` URLs in content. Add alt text and captions where applicable. Project and article slugs must be unique within their collections. Use lowercase, hyphen-separated slugs and reserve `unavailable` and `__unpublished__` for internal routing. The [Journal guide](docs/JOURNAL.md) covers MDX metadata, local draft previews, and publishing. Projects and article links, search, and the sitemap derive their entries from the same content records.

The HTML resume draws from the shared profile, employment, education and project records. **Download CV** is available from Resume and Recruiter when the approved file is present at `public/documents/mohamed-zihan-resume.pdf` at build time. It downloads from `/documents/mohamed-zihan-resume.pdf`. **Print resume** prints the HTML resume without the site navigation, footer or actions.

## Environment and Vercel deployment

| Variable | Configuration |
| --- | --- |
| `SITE_URL` | Required for indexing and canonical URLs in production. Use the approved HTTPS origin, with no path, query, or fragment. |
| `GITHUB_TOKEN` | Optional server-only credential for GitHub GraphQL. Store it in the deployment environment or in an ignored local `.env.local` file. |

1. Import the repository into Vercel using the Next.js preset and the repository root. The manifest selects Node.js 24.x. Check the deployment settings against the [Vercel Node.js runtime documentation](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).
2. Configure the approved domain and set `SITE_URL` for the Production environment before building. The public GitHub calendar works without a token.
3. Deploy a Preview and smoke-test the routes, search, projects, resume, and contact links. Preview builds and builds without an approved origin emit noindex and exclude pages from the sitemap.
4. After approval, deploy to Production. Confirm that `/robots.txt` advertises `/sitemap.xml`, that sitemap URLs use the approved domain, and that page canonicals, the favicon, and `/social-card` resolve. Verify the optional PDF and the GitHub activity card.

### GitHub contribution calendar

Set the public profile username in `src/content/socials.ts`. The server retrieves 168 UTC dates. The card shows the latest 12, 16, or 24 weeks based on its width and displays totals for the visible dates.

1. If `GITHUB_TOKEN` is set, the server first tries the [official GitHub GraphQL API](https://docs.github.com/en/graphql/reference/users#contributioncalendar). For independent GraphQL use, configure a classic token with no scopes belonging to a separate viewer account. For a token with broader or unknown access, or one belonging to the profile owner, the app checks the counts against the anonymous public profile before using them.
2. Leave the token unset for zero-configuration access through the [public GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api). This provider is also used when GraphQL fails or disagrees with the public profile. It receives the public username only. GitHub may show anonymized private contribution counts if the profile owner has chosen to publish them.
3. The server revalidates successful data through the Next.js Data Cache. If neither provider can supply a usable calendar, the last successful result can be shown for up to seven days where the cache retains it. The card shows an unavailable message and keeps the profile link if the cache is empty or too old.

See [Progress](docs/PROGRESS.md) for verification results and [Content checklist](docs/CONTENT_CHECKLIST.md) for pending assets.
