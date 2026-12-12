import { existsSync } from "node:fs";
import { join } from "node:path";
import { pageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { Download, MapPin } from "lucide-react";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { education } from "@/content/education";
import { employment, employmentPeriod } from "@/content/experience";
import { personal } from "@/content/personal";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { contactLinks } from "@/content/socials";
import { PrintButton } from "./print-button";
import styles from "./resume.module.css";

export const metadata = pageMetadata("/resume", "Resume", `Online resume for ${personal.resumeName}, ${personal.role}.`);

const pdfName = "mohamed-zihan-resume.pdf";

export default function ResumePage() {
  const hasPdf = existsSync(join(process.cwd(), "public", "resume", pdfName));

  return (
    <div className={`site-container ${editorial.page} ${styles.resume}`}>
      <div className={styles.toolbar}>
        <p className={editorial.label}>Resume</p>
        <div className={styles.actions}>
          {hasPdf && (
            <a href={`/resume/${pdfName}`} download={pdfName} className={buttonVariants()}>
              <Download aria-hidden="true" /> Download PDF
            </a>
          )}
          <PrintButton />
        </div>
      </div>
      <article aria-labelledby="resume-name">
        <Card className={styles.sheet}>
          <header className={styles.identity}>
            <h1 id="resume-name">{personal.resumeName}</h1>
            <p>{personal.role}</p>
            <p className={styles.location}><MapPin size={16} aria-hidden="true" /> {personal.location} · {personal.workArrangement}</p>
            {!!contactLinks.length && (
              <ul className={styles.contactLinks} role="list">
                {contactLinks.map(({ href, label, kind, detail }) => (
                  <li key={href}><a href={href}>{kind === "email" ? detail : label}</a></li>
                ))}
              </ul>
            )}
          </header>
          <div className={styles.columns}>
            <section className={styles.section}>
              <h2 className={editorial.sectionTitle}>Experience</h2>
              <ul className={styles.records} role="list">
                {employment.map((role) => (
                  <li key={role.employer}>
                    <h3>{role.employer}</h3>
                    <p>{[role.title, employmentPeriod(role), role.location, role.arrangement].filter(Boolean).join(" · ")}</p>
                    {role.description && <p>{role.description}</p>}
                    {!!role.responsibilities?.length && (
                      <ul className={styles.bullets}>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
            <section className={styles.section}>
              <h2 className={editorial.sectionTitle}>Education</h2>
              <ul className={styles.records} role="list">
                {education.map(({ name, institution, status, period, details }) => (
                  <li key={name}>
                    <h3>{name}</h3>
                    <p>{institution}</p>
                    <p>{[status, period].filter(Boolean).join(" · ")}</p>
                    {details && <p>{details.join(" · ")}</p>}
                  </li>
                ))}
              </ul>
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
              <h2 className={editorial.sectionTitle}>Technical Skills</h2>
              <ul className={styles.records} role="list">
                {skills.map(({ title, entries }) => (
                  <li key={title}><h3>{title}</h3><p>{entries.map(({ name }) => name).join(", ")}</p></li>
                ))}
              </ul>
            </section>
          </div>
        </Card>
      </article>
    </div>
  );
}
