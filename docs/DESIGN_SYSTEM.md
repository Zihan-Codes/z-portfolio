# Design system

Use a restrained Bento grid for browsing and editorial layouts for reading. Give the hero, featured work and primary actions the strongest hierarchy. Use subtle borders, modest radii, minimal shadows and real approved imagery. Avoid decorative badges, neon, gradients, faux terminals, typing effects, heavy 3D and artificial loaders.

## Tokens

Define semantic CSS variables in `src/app/globals.css` and map them through Tailwind's `@theme inline`. Match shadcn's contract for surfaces, foregrounds, borders and focus rings. Keep brand color distinct from neutral hover surfaces.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#F5F6F8` | `#101318` |
| Card surface | `#FFFFFF` | `#1C2129` |
| Primary text | `#14181F` | `#F5F5F5` |
| Secondary text | `#64748B` | `#94A3B8` |
| Brand accent | `#237A57` | `#A4EAC0` |
| Text on filled accent | `#FFFFFF` | `#101318` |

Treat these as starting values. Validate normal text at 4.5:1 and large text and essential UI indicators at 3:1 across actual backgrounds and interactive states. Use separate border and focus tokens so decorative borders can stay subdued. Provide Light, Dark and System settings through a shared next-themes provider, default to System, and verify persistence and hydration on reload.

- **Typography** — Use Geist for body and controls, Space Grotesk for major headings, and Geist Mono for code and technical labels. Load with `next/font`. Start with 16px body text, 1.6 line height, and fluid display headings using `clamp()`. Keep article prose near 65ch.
- **Spacing** — Start with a 4px base and steps of 4, 8, 12, 16, 24, 32, 48 and 64px. Use larger gaps between sections than between related elements.
- **Radii and elevation** — Start with 8px controls and 12–16px cards. Use a restrained shadow for overlays and borders for most cards.
- **Motion** — Start at 150–220ms for feedback and small transitions. Respect reduced motion in CSS and Motion. All content and controls remain available with movement disabled.

## Responsive layout

| Width | Layout and navigation |
| --- | --- |
| 320–639px | Single-column content with compact two-up cards where labels fit. Use 16px gutters and a fixed five-item bottom nav. |
| 640–1023px | Two-column layouts where useful, 24px gutters and compact navigation. Keep bottom navigation until the header can fit all desktop controls. |
| 1024px and up | Multi-column Bento layouts, 32px gutters and full header when controls fit. Cap the outer frame near 1200px and constrain prose independently. |

Treat breakpoints as proposals and test at 320, 375, 390, 430, 768, 1024, 1440 and 1920px. Maintain logical reading and focus order across card spans. Reserve space equal to the fixed bar plus `env(safe-area-inset-bottom)` and account for fixed UI when scrolling to anchors. Allow long text to wrap and scroll code blocks locally. Target 44px touch areas and make every action available without hover.

## Component patterns

- **Shell** — Shared header, main landmark, skip link, footer and responsive navigation. Use `aria-current` for the current page. More opens a labeled, keyboard-operable menu or dialog with predictable focus dismissal and return.
- **Buttons and links** — Use links for navigation and buttons for actions. Label icon-only controls, show visible focus and avoid competing primary actions within a card.
- **Bento and project cards** — Use a clear heading, concise copy and a dedicated link. Reserve consistent image space with dimensions and responsive `sizes`. Keep category and technology tags readable without relying on color.
- **Timeline and filters** — Use semantic lists and native disclosure or accessible shadcn primitives. Convey selected filters through both styling and accessible state.
- **Editorial pages** — Use a single page heading, readable section hierarchy, figure captions, scrollable code blocks and text alternatives for diagrams. Keep the resume printable with navigation and controls hidden in print.
- **Missing content** — Show brief, explicit empty states where useful. Render links and downloads once approved destinations or files exist. Use neutral portrait and project placeholders until approved assets arrive.
