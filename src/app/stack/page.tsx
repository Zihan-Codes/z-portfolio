import { Blocks, BrainCircuit, Cloud, CodeXml, Database, PanelsTopLeft, Server, Wrench } from "lucide-react";
import { ArchitectureDiagram } from "@/components/portfolio/architecture-diagram";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { TechnologyIcon } from "@/components/portfolio/technology-icon";
import { Card } from "@/components/ui/card";
import { portfolioArchitecture } from "@/content/architecture";
import { portfolioStack, skills, type SkillContext } from "@/content/skills";
import { pageMetadata } from "@/lib/site-metadata";
import styles from "./stack.module.css";

export const metadata = pageMetadata("/stack", "Tech Stack", "Mohamed Zihan’s technical skills, project experience and current learning interests.");

const categoryIcons = {
  "Programming languages": CodeXml,
  "Frontend & Mobile": PanelsTopLeft,
  Backend: Server,
  Databases: Database,
  "Cloud and DevOps": Cloud,
  Blockchain: Blocks,
  "Development tools": Wrench,
  "Currently exploring": BrainCircuit,
};

const contextStyles: Record<SkillContext, string> = {
  Professional: styles.professional,
  "Academic project": styles.academic,
  "Personal project": styles.personal,
  Learning: styles.exploring,
};

export default function StackPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Tech stack">
        Technologies I use in software engineering, project work and learning.
      </EditorialHeader>
      <div className={styles.grid}>
        {skills.map(({ title, entries }) => {
          const CategoryIcon = categoryIcons[title];
          const startsDesktopColumn = title === "Backend" || title === "Cloud and DevOps";
          return (
            <Card
              key={title}
              className={`${styles.category} ${title === "Currently exploring" ? styles.learning : ""}`}
              data-column-start={startsDesktopColumn || undefined}
            >
              <h2 className={`${editorial.sectionTitle} ${styles.categoryTitle}`}>
                <CategoryIcon size={19} aria-hidden="true" /> {title}
              </h2>
              <ul className={styles.entries} role="list">
                {entries.map(({ name, contexts }) => (
                  <li key={name} className={styles.tile}>
                    <div className={styles.technology}>
                      <TechnologyIcon name={name} />
                      <span>{name}</span>
                    </div>
                    {!!contexts.length && (
                      <ul className={styles.contexts} aria-label="Experience context" role="list">
                        {contexts.map((context) => (
                          <li key={context} className={contextStyles[context]}>{context}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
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
