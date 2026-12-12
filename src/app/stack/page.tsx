import { BrandIcon } from "@/components/portfolio/brand-icon";
import { ArchitectureDiagram } from "@/components/portfolio/architecture-diagram";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { Card } from "@/components/ui/card";
import { portfolioArchitecture } from "@/content/architecture";
import { portfolioStack, skills } from "@/content/skills";
import { pageMetadata } from "@/lib/site-metadata";
import styles from "./stack.module.css";

export const metadata = pageMetadata("/stack", "Tech Stack", "Mohamed Zihan’s technical skills, project experience and current learning interests.");

const logos: Readonly<Partial<Record<string, string>>> = {
  Docker: "docker",
  Git: "git",
  GitHub: "github",
  JavaScript: "javascript",
  Jenkins: "jenkins",
  Laravel: "laravel",
  MongoDB: "mongodb",
  MySQL: "mysql",
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  PHP: "php",
  PostgreSQL: "postgresql",
  Python: "python",
  React: "react",
  "Spring Boot": "springboot",
  TypeScript: "typescript",
  Vercel: "vercel",
};

export default function StackPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Tech stack">
        Technologies I use in software engineering, project work and learning.
      </EditorialHeader>
      <div className={styles.grid}>
        {skills.map(({ title, entries }) => (
          <Card key={title} className={`${styles.category} ${title === "Currently exploring" ? styles.learning : ""}`}>
            <h2 className={editorial.sectionTitle}>{title}</h2>
            <ul className={styles.entries} role="list">
              {entries.map(({ name, contexts }) => {
                const logo = logos[name];
                return (
                  <li key={name}>
                    {logo && <BrandIcon slug={logo} />}
                    <div>
                      <span>{name}</span>
                      {!!contexts.length && <small>{contexts.join(" · ")}</small>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
      <section aria-labelledby="portfolio-architecture-title">
        <Card className={`${styles.category} mt-4`}>
          <h2 id="portfolio-architecture-title" className={editorial.sectionTitle}>Portfolio architecture</h2>
          <p>{portfolioStack.join(" · ")}</p>
          <ArchitectureDiagram graph={portfolioArchitecture} />
        </Card>
      </section>
    </div>
  );
}
