# Implementation plan

Complete one phase per implementation task and stop at its boundary. Use [requirements](REQUIREMENTS.md), the [design system](DESIGN_SYSTEM.md) and the [content checklist](CONTENT_CHECKLIST.md) as inputs.

| Phase | Work | Acceptance criteria |
| --- | --- | --- |
| 1. Design system and shell | Establish tokens, fonts, shared shell, navigation data, desktop header, mobile bar and More menu. Wire persisted themes and use accessible shadcn primitives where appropriate. | Keyboard focus, active-page states, safe-area spacing and theme persistence work. Navigation only links to routes that have shipped. Add remaining destinations as their pages ship. Reserve the command palette for Phase 6. |
| 2. Homepage | Replace the starter with responsive Bento sections for hero, work, background, learning, activity, writing and contact. Establish typed personal, education and featured content. | Hero shows name, role and available actions early. Cards flow without overflow and make missing items clear. Populate activity and journal previews when genuine data and entries become available. |
| 3. About, Experience and Stack | Build editorial About, career timeline and categorized skills. | Verified education and employment appear with correct attribution. Details expand accessibly where useful. Skill entries identify professional, project or learning context. |
| 4. Projects and case studies | Add listing, filters, reusable case-study layout and static slug generation where supported by the installed configuration. | All five filters work with keyboard and touch. Published slugs resolve, unknown slugs return 404, and approved previews, architecture, contributions and optional links render from typed records. |
| 5. Journal, Resume and Contact | Add journal index and articles, HTML resume with print styles, and verified contact links. | Journal has an honest empty state until articles are approved. Published entries show dates and reading time. Resume works at mobile widths and prints cleanly. The download appears when a real PDF exists. |
| 6. Advanced features | Add command palette, searchable content, real GitHub activity, architecture interactions and AI or learning content as inputs become available. Evaluate a recruiter view if requested. | Ctrl+K and Cmd+K open the palette with predictable focus and dismissal. Search opens valid destinations. GitHub integration handles errors and rate limits without fabricated activity. Diagram interactions work with keyboard and touch. |
| 7. Release verification | Audit accessibility, SEO, performance, links and deployment. Verify metadata, sitemap, robots and social cards. | All supported widths pass responsive checks. Published routes and assets resolve. A production build passes and Vercel deployment is verified against the approved domain and runtime. |
| 8. Real portfolio content | Integrate approved professional information, education, projects, skills, and contact details into the existing portfolio. | Shared records drive the public pages, resume, recruiter view, search and metadata. Unpublished content and absent assets stay out of public views. |
| 9. Visual refinement | Tighten typography and spacing, and refine the homepage, project cards, career timeline, stack, Contact and footer. | Existing branding and navigation are preserved. Both themes pass responsive, focus, overflow and safe-area checks. |

## Proposed folder structure

```text
src/
  app/
    layout.tsx
    globals.css
    page.tsx
    about/page.tsx
    experience/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    stack/page.tsx
    journal/page.tsx
    journal/[slug]/page.tsx
    resume/page.tsx
    contact/page.tsx
    not-found.tsx
    robots.ts
    sitemap.ts
  components/
    ui/          # shadcn primitives
    layout/      # header, bottom navigation, footer and shell
    portfolio/   # reusable content cards and editorial components
  content/
    personal.ts
    education.ts
    experience.ts
    projects.ts
    skills.ts
    socials.ts
    journal.ts
  lib/           # shared utilities and integrations when needed
public/
  images/
  resume/
docs/
```

Keep pages and layouts as Server Components by default. Use client boundaries for theme, active navigation, menus, filters and later search or diagram interaction. Start with structured TypeScript for content, typed optional fields for missing assets and links, and discriminated article blocks for prose, code and diagrams if needed. Keep route-only components near their route and extract shared pieces when reused. Add the files and directories as phases need them.

## Verification after each phase

- Run `npm run lint`, `npx next typegen` followed by `npx tsc --noEmit`, and `npm run build`. Use the corresponding `.cmd` launchers if Windows PowerShell blocks npm or npx scripts.
- When browser tooling is available, test affected layouts at the widths in the design system and check keyboard navigation, focus, touch targets, light/dark/system preferences and reduced motion where relevant.
- Update [progress](PROGRESS.md) with changed files, completed requirements, check results, limitations and the next phase. Stop before starting that phase.
