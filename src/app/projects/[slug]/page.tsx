import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site-metadata";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { ArchitectureDiagram } from "@/components/portfolio/architecture-diagram";
import { ProjectMedia } from "@/components/portfolio/project-media";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { findProject, projectCategories, projects, type ProjectImage } from "@/content/projects";
import listing from "../projects.module.css";
import styles from "./case-study.module.css";

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) notFound();

  return pageMetadata(`/projects/${project.slug}`, project.title, project.description);
}

function StudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={editorial.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return items.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

function StudyImage({ image, caption }: { image: ProjectImage; caption?: string }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.figureImage}><Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 680px, 100vw" /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { caseStudy } = project;
  const proseSections = [
    { title: "Problem statement", items: caseStudy?.problem },
    { title: "Personal contribution", items: caseStudy?.contribution },
  ];
  const closingSections = [
    { title: "Outcomes", items: caseStudy?.outcomes },
    { title: "Lessons learned", items: caseStudy?.lessons },
  ];

  return (
    <div className={`site-container ${editorial.page}`}>
      <Link href="/projects" className={buttonVariants({ variant: "outline" })}>
        <ArrowLeft aria-hidden="true" /> All projects
      </Link>
      <EditorialHeader title={project.title}>{project.description}</EditorialHeader>
      <div className={styles.layout}>
        <article className={styles.article} aria-label="Case study">
          <StudySection title="Overview"><Paragraphs items={project.overview} /></StudySection>
          {proseSections.map(({ title, items }) => items?.length ? (
            <StudySection key={title} title={title}><Paragraphs items={items} /></StudySection>
          ) : null)}
          {caseStudy?.architecture && (
            <StudySection title="Architecture">
              <Paragraphs items={caseStudy.architecture.description} />
              {caseStudy.architecture.diagram && <StudyImage image={caseStudy.architecture.diagram} />}
              {caseStudy.architecture.graph && <ArchitectureDiagram graph={caseStudy.architecture.graph} />}
            </StudySection>
          )}
          {!!caseStudy?.challenges?.length && (
            <StudySection title="Technical challenges">
              {caseStudy.challenges.map(({ challenge, response }) => (
                <div key={challenge}><h3>{challenge}</h3><p>{response}</p></div>
              ))}
            </StudySection>
          )}
          {!!caseStudy?.implementation?.length && (
            <StudySection title="Implementation"><Paragraphs items={caseStudy.implementation} /></StudySection>
          )}
          {!!caseStudy?.screenshots?.length && (
            <StudySection title="Screenshots">
              {caseStudy.screenshots.map((image) => <StudyImage key={image.src} image={image} caption={image.caption} />)}
            </StudySection>
          )}
          {closingSections.map(({ title, items }) => items?.length ? (
            <StudySection key={title} title={title}><Paragraphs items={items} /></StudySection>
          ) : null)}
          {!caseStudy && (
            <p className={styles.pending}>Contribution, technical details and outcomes will be added when verified.</p>
          )}
        </article>
        <aside aria-label="Project details">
          <Card className={styles.sidebar}>
            <ProjectMedia image={project.preview} illustration={project.illustration}
              sizes="(min-width: 768px) 380px, 100vw" className={listing.preview} />
            <dl>
              <dt className={editorial.label}>Category</dt>
              <dd>{project.category ? projectCategories[project.category] : "Pending confirmation"}</dd>
              {project.category === "professional" && (
                <><dt className={editorial.label}>Team credit</dt><dd>{project.teamCredit}</dd></>
              )}
              <dt className={editorial.label}>Technologies</dt>
              <dd>{project.technologies?.length ? (
                <ul className={listing.tags} role="list">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              ) : "Pending confirmation"}</dd>
            </dl>
            {!!project.links?.length && (
              <div className={styles.links}>
                {project.links.map(({ href, label }) => (
                  <a key={href} href={href} className={buttonVariants({ variant: "outline" })}>
                    {label} <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
