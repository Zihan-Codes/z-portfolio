import { pageMetadata } from "@/lib/site-metadata";
import { ArchitectureDiagram } from "@/components/portfolio/architecture-diagram";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { Card } from "@/components/ui/card";
import { portfolioArchitecture } from "@/content/architecture";
import { skills } from "@/content/skills";
import styles from "./stack.module.css";

export const metadata = pageMetadata("/stack", "Tech Stack", "Technologies used in this portfolio, learning interests and an interactive architecture overview.");

export default function StackPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Tech stack">
        Technologies used in this portfolio and topics I’m currently exploring.
      </EditorialHeader>
      <div className={styles.grid}>
        {skills.map(({ title, entries }) => (
          <Card key={title} className={`${styles.category} ${entries.some(({ context }) => context === "Learning") ? styles.learning : ""}`}>
            <h2 className={editorial.sectionTitle}>{title}</h2>
            {entries.length ? (
              <ul className={styles.entries} role="list">
                {entries.map(({ name, context }) => (
                  <li key={name}>
                    <span>{name}</span>
                    <small className={editorial.label}>{context}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={editorial.muted}>Technology details pending.</p>
            )}
          </Card>
        ))}
      </div>
      <section aria-labelledby="portfolio-architecture-title">
        <Card className={`${styles.category} mt-4`}>
          <h2 id="portfolio-architecture-title" className={editorial.sectionTitle}>Portfolio architecture</h2>
          <ArchitectureDiagram graph={portfolioArchitecture} />
        </Card>
      </section>
    </div>
  );
}
