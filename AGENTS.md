<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->


## Portfolio engineering

- Follow [requirements](docs/REQUIREMENTS.md), [design system](docs/DESIGN_SYSTEM.md) and [implementation plan](docs/IMPLEMENTATION_PLAN.md). Work one phase at a time and stop at its boundary.
- Keep strict TypeScript and the App Router. Use Server Components by default and keep interactive client boundaries small.
- Prefer existing compatible dependencies. Use Tailwind semantic tokens, shadcn where appropriate, Lucide icons, next-themes and restrained Motion. Keep the site Vercel-deployable with local content.
- Store portfolio content in typed modules. Publish verified facts, approved assets and working links. Keep confidential information and secrets out of the repository.
- Build mobile-first with semantic HTML, keyboard support, visible focus, safe-area spacing and reduced-motion support. Use Next.js font and image optimization.
- After each implementation phase, run lint, type generation and TypeScript checks, and a production build. Test relevant widths in a browser when available and record results in [progress](docs/PROGRESS.md).
