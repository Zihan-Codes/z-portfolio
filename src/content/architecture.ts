export type ArchitectureGraph = {
  nodes: readonly { id: string; label: string; description: string }[];
  connections: readonly { from: string; to: string; label: string }[];
};

export const portfolioArchitecture: ArchitectureGraph = {
  nodes: [
    { id: "content", label: "Typed content", description: "Local TypeScript modules hold professional experience, qualifications, project case studies and journal records." },
    { id: "rendering", label: "App Router", description: "Next.js renders public portfolio pages and prerenders published project and article slugs." },
    { id: "browser", label: "Browser", description: "The browser receives HTML and CSS. Client components handle search, filters and theme preferences." },
  ],
  connections: [
    { from: "content", to: "rendering", label: "Supplies page content" },
    { from: "rendering", to: "browser", label: "Delivers the rendered page" },
  ],
};
