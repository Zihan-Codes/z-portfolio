import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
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
      <ProjectFilter entries={projects.map((project) => ({
        slug: project.slug,
        category: project.category,
        card: (
          <Card className={styles.card}>
            <ProjectMedia image={project.preview} illustration={project.illustration}
              className={styles.preview} sizes="(min-width: 1280px) 570px, (min-width: 640px) 48vw, 100vw" />
            <div className={styles.cardBody}>
              <p className={`${editorial.label} ${styles.category}`}>
                {project.category ? projectCategories[project.category] : "Category pending"}
              </p>
              <h2 className={editorial.sectionTitle}>
                <Link href={`/projects/${project.slug}`} className={styles.cardLink}>
                  {project.title}<ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </h2>
              <p className={editorial.muted}>{project.description}</p>
              {project.technologies?.length ? (
                <ul className={styles.tags} aria-label="Technologies" role="list">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              ) : <p className={styles.pending}>Technology details pending</p>}
            </div>
          </Card>
        ),
      }))} />
    </div>
  );
}
