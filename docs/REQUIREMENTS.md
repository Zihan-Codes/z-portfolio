# Mohamed Zihan — Personal Portfolio V2

The existing portfolio is at https://zihan.vercel.app. V2 is a complete redesign.

## 1. Project objective

Build a premium, unique, modern, professional and highly responsive portfolio website.

The website should feel like a thoughtfully designed digital product rather than a traditional portfolio template or online CV.

It must showcase professional software engineering experience, technical expertise, real-world projects, education, personality and future interests in artificial intelligence.

The design must prioritize usability, readability, accessibility, performance and maintainability.

## 2. Technology stack

Use:

- Next.js with App Router
- TypeScript with strict typing
- Tailwind CSS
- shadcn/ui where appropriate
- Lucide React icons
- Motion for subtle animations
- next-themes for theme management
- Next.js Image and Font optimization
- MDX or structured local content for articles and project case studies

Use the currently installed compatible package versions.

Do not introduce a database, authentication system or separate backend unless explicitly required later.

The website must be deployable to Vercel.

## 3. Visual design direction

Combine a modern Bento grid with editorial-style content layouts.

Design principles:

- Minimal but visually distinctive.
- Professional and premium.
- Strong typography and visual hierarchy.
- Consistent spacing and alignment.
- Clean cards with subtle borders.
- Rounded corners without excessive rounding.
- Restrained shadows.
- Intentional use of whitespace.
- Meaningful micro-interactions.
- Avoid generic portfolio templates.

Do not use excessive gradients, neon effects, glowing borders, fake terminal interfaces, unnecessary typing animations, heavy 3D effects or artificial loading screens.

## 4. Design system

Dark theme:

- Background: #101318
- Card surface: #1C2129
- Accent: #A4EAC0
- Primary text: #F5F5F5
- Secondary text: #94A3B8

Light theme:

- Background: #F5F6F8
- Card surface: #FFFFFF
- Accent: #237A57
- Primary text: #14181F
- Secondary text: #64748B

Use these as starting colours and refine them where necessary to meet accessibility and contrast requirements.

Typography:

- Geist or Inter for general content.
- Space Grotesk for major headings.
- Monospace font for technical labels where appropriate.

Use centralized CSS design tokens for colours, spacing, radii, typography and shadows.

Support light, dark and system themes with persistent preferences.

## 5. Responsive requirements

The website must be mobile-first and work properly from 320px width through large desktop displays.

Desktop:

- Multi-column Bento layouts.
- Professional top navigation.
- Spacious editorial layouts.
- Maximum content width to prevent overstretching.

Tablet:

- Adaptable two-column layouts.
- Compact navigation.
- Appropriate touch targets.

Mobile:

- Single-column and suitable two-column cards.
- Application-style bottom navigation.
- Safe-area support.
- No horizontal page overflow.
- No hover-dependent functionality.
- Touch-friendly buttons and interactions.
- Fixed navigation must not cover content.

Test representative widths including 320px, 375px, 390px, 430px, 768px, 1024px, 1440px and 1920px.

Do not simply shrink desktop components to fit mobile.

## 6. Application routes

Create the following pages:

- / — Home
- /about — About me
- /experience — Professional experience
- /projects — Projects
- /projects/[slug] — Individual project case studies
- /stack — Technology stack
- /journal — Engineering journal
- /journal/[slug] — Individual articles
- /resume — Responsive online resume
- /contact — Contact information

A recruiter-friendly view may be implemented later at /recruiter.

## 7. Navigation

Desktop navigation should provide clear access to Home, About, Experience, Projects, Stack, Journal and Contact.

Include a prominent resume action, theme switcher and command palette trigger.

Mobile bottom navigation should contain:

- Home
- Work
- Career
- About
- More

The More menu should provide access to Stack, Journal, Resume, Contact and theme settings.

Provide clear active-page states and accessible keyboard navigation.

## 8. Homepage

Build a distinctive responsive Bento homepage.

Include:

- Professional hero introduction.
- Name and software engineer title.
- Short description of professional focus.
- Explore Work action.
- Resume action.
- Professional portrait.
- Current employment summary.
- Education summary.
- Featured engineering project.
- Technology stack preview.
- Current learning interests.
- GitHub activity preview.
- Latest journal entries when available.
- Contact and social links.

Avoid overcrowding the homepage.

Important information must be visible early in the page.

## 9. About page

Include a concise professional introduction, personal journey, education, interests, career goals and a Beyond the Keyboard section.

Avoid duplicated introductions and long generic paragraphs.

Use editorial typography, photographs and structured content.

## 10. Experience page

Create a professional career timeline with employment information, roles, date ranges, responsibilities, achievements, technical contributions and technologies used.

Support expandable details when appropriate.

Do not invent employment details or measurable achievements.

## 11. Projects

Support filtering by:

- All
- Professional
- Personal
- Academic
- AI and Research

Each project card should include a preview image, name, category, concise description, technology tags and case study link.

Individual project case studies should support:

- Project overview
- Problem statement
- My role and contribution
- Technical implementation
- Architecture
- Challenges and solutions
- Outcomes
- Lessons learned
- Screenshots
- GitHub and demo links where available

Professional projects must clearly distinguish personal contributions from ownership of the entire product.

Never expose confidential company information.

## 12. Tech stack

Categorize technologies into frontend, backend, databases, infrastructure, development tools and currently learning.

Distinguish professional experience, project experience and learning where appropriate.

Do not use arbitrary skill percentages or progress bars.

## 13. Journal

Create a clean article listing with categories, descriptions, publication dates and reading times.

Support technical articles, engineering lessons, research notes and learning experiences.

Use readable editorial article layouts with code blocks and diagrams.

Do not publish fabricated articles.

## 14. Resume

Create a responsive HTML resume with a PDF download action.

The HTML resume must be readable on mobile without requiring users to zoom into a PDF.

Support print-friendly styling.

## 15. Contact

Provide professional email, LinkedIn, GitHub and other verified contact methods.

Do not add multiple floating contact buttons.

If a contact form is implemented later, it must have genuine submission functionality. Do not simulate successful submission.

## 16. Advanced features

Plan for:

- Ctrl+K and Cmd+K command palette.
- Searchable navigation and portfolio content.
- Recruiter-friendly view.
- GitHub contribution visualization using real data.
- Interactive architecture diagrams.
- Theme persistence.
- Subtle page and component transitions.
- Learning and AI project sections.

Implement these in later phases rather than all at once.

## 17. Content management

Store portfolio content in centralized typed data files or structured content modules.

Separate personal information, experience, projects, skills, education, social links and journal content from UI components.

Known information:

- Name: Mohamed Zihan
- Professional title: Software Engineer
- Country: Sri Lanka
- Education: BSc (Hons) in Information Technology, University of Moratuwa, 2020–2024
- Previous internship: ICT Agency of Sri Lanka
- Previous part-time employment: ExDu Consultants
- Existing projects: Hospital Management Security System, Companion and Diary Mobile App
- Interests: Software engineering and artificial intelligence

Additional employment information, project contributions, dates, links, images and resume files will be supplied later.

Use clearly identified placeholders where information is missing.

Never fabricate experience, testimonials, statistics, GitHub contributions, qualifications or achievements.

## 18. Engineering standards

- Use reusable, maintainable components.
- Use strict TypeScript and avoid unnecessary any types.
- Use server components by default.
- Use client components only where interaction requires them.
- Avoid unnecessary dependencies and overengineering.
- Use semantic HTML.
- Provide keyboard accessibility and visible focus states.
- Respect reduced-motion preferences.
- Optimize images and fonts.
- Prevent unnecessary layout shifts.
- Provide appropriate metadata, sitemap, robots configuration and social sharing metadata.
- Keep secrets out of source control.
- Do not introduce broken links or non-functional buttons.
- Use graceful empty and error states.
- Maintain a consistent visual design across all pages.

## 19. Development workflow

Develop the project in phases.

Phase 1: Design system, shared layout and navigation.

Phase 2: Responsive homepage.

Phase 3: About, Experience and Tech Stack.

Phase 4: Projects and case study pages.

Phase 5: Journal, Resume and Contact.

Phase 6: Advanced features and integrations.

Phase 7: Testing, accessibility, performance, SEO and deployment preparation.

After each phase:

- Run lint checks.
- Run TypeScript checks.
- Run a production build.
- Test relevant responsive layouts using browser tools when available.
- Report changed files, completed requirements and remaining limitations.
- Update project progress documentation.
- Stop before implementing the next phase.

See [Implementation plan](IMPLEMENTATION_PLAN.md) for phase acceptance criteria and [Progress](PROGRESS.md) for current status.
