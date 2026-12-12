import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { TechnologyIcon } from "@/components/portfolio/technology-icon";
import { ProjectMedia } from "@/components/portfolio/project-media";
import { Card } from "@/components/ui/card";
import { projectCategories, projects } from "@/content/projects";
import { ProjectFilter } from "./project-filter";
import styles from "./projects.module.css";

export const metadata = pageMetadata("/projects", "Projects", "Selected software projects and case studies from Mohamed Zihan’s portfolio.");

export default function ProjectsPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Projects">Selected software projects and case studies.</EditorialHeader>
      <ProjectFilter categories={projectCategories} entries={projects.map((project) => ({
        slug: project.slug,
        category: project.category,
        card: (
          <Card className={styles.card}>
            <ProjectMedia cover={project.cover}
              className={styles.preview} sizes="(min-width: 1280px) 390px, (min-width: 640px) 48vw, 100vw" />
            <div className={styles.cardBody}>
              <div className={styles.categorySlot}>
                {project.category && (
                  <p className={`${editorial.label} ${styles.category}`}>{projectCategories[project.category]}</p>
                )}
              </div>
              <h2 className={`${editorial.sectionTitle} ${styles.cardTitle}`}>
                <Link href={`/projects/${project.slug}`} className={styles.cardLink}>
                  <span>{project.title}</span><ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </h2>
              <p className={editorial.muted}>{project.description}</p>
              {!!project.technologies.length && (
                <ul className={styles.tags} aria-label="Technologies" role="list">
                  {project.technologies.map((technology) => <li key={technology}><TechnologyIcon name={technology} size={14} /> {technology}</li>)}
                </ul>
              )}
            </div>
          </Card>
        ),
      }))} />
    </div>
  );
}
