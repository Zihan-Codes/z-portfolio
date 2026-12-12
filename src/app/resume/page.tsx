import { existsSync } from "node:fs";
import { join } from "node:path";
import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { Download, MapPin } from "lucide-react";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { education } from "@/content/education";
import { currentEmployment, previousEmployment } from "@/content/experience";
import { personal } from "@/content/personal";
import { projects } from "@/content/projects";
import { portfolioStack } from "@/content/skills";
import { contactLinks } from "@/content/socials";
import { PrintButton } from "./print-button";
import styles from "./resume.module.css";

export const metadata = pageMetadata("/resume", "Resume", `Online resume for ${personal.name}, ${personal.role}.`);

const pdfName = "mohamed-zihan-resume.pdf";

export default function ResumePage() {
  const hasPdf = existsSync(join(process.cwd(), "public", "documents", pdfName));

  return (
    <div className={`site-container ${editorial.page} ${styles.resume}`}>
      <div className={styles.toolbar}>
        <p className={editorial.label}>Resume</p>
        <div className={styles.actions}>
          {hasPdf && (
            <a href={`/documents/${pdfName}`} download={pdfName} className={buttonVariants()}>
              <Download aria-hidden="true" /> Download PDF
            </a>
          )}
          <PrintButton />
        </div>
      </div>
      <article aria-labelledby="resume-name">
        <Card className={styles.sheet}>
          <header className={styles.identity}>
            <h1 id="resume-name">{personal.name}</h1>
            <p>{personal.role}</p>
            <p className={styles.location}><MapPin size={16} aria-hidden="true" /> {personal.location}</p>
            {!!contactLinks.length && (
              <ul className={styles.contactLinks} role="list">
                {contactLinks.map(({ href, detail }) => <li key={href}><a href={href}>{detail}</a></li>)}
              </ul>
            )}
          </header>
          <div className={styles.columns}>
            <section className={styles.section}>
              <h2 className={editorial.sectionTitle}>Experience</h2>
              {currentEmployment.employer && <p>{personal.role} · {currentEmployment.employer}</p>}
              <ul className={styles.records} role="list">
                {previousEmployment.map((role) => (
                  <li key={role.organization}>
                    <h3>{role.organization}</h3>
                    <p>{role.title ?? role.arrangement}{role.dates && ` · ${role.dates}`}</p>
                    {!!role.responsibilities?.length && (
                      <ul className={styles.bullets}>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
            <section className={styles.section}>
              <h2 className={editorial.sectionTitle}>Education</h2>
              <h3>{education.degree}</h3>
              <p>{education.university}</p>
              <p><time dateTime={String(education.startYear)}>{education.startYear}</time>–<time dateTime={String(education.endYear)}>{education.endYear}</time></p>
            </section>
            <section className={styles.section}>
              <h2 className={editorial.sectionTitle}>Projects</h2>
              <ul className={styles.records} role="list">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
                    <p>{project.description}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className={styles.section}>
              <h2 className={editorial.sectionTitle}>Portfolio stack</h2>
              <ul className={styles.tags} role="list">{portfolioStack.map((name) => <li key={name}>{name}</li>)}</ul>
            </section>
          </div>
        </Card>
      </article>
    </div>
  );
}
