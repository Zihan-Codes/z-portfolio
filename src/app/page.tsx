import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness,
  Code2, GitBranch, GraduationCap, MapPin,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/site-metadata";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { education } from "@/content/education";
import { currentEmployment } from "@/content/experience";
import { homepage } from "@/content/home";
import { personal } from "@/content/personal";
import { featuredProject } from "@/content/projects";
import { learning, portfolioStack } from "@/content/skills";
import { contactLinks } from "@/content/socials";
import { GitHubActivity } from "./_home/github-activity";
import { Portrait, ProjectArt } from "./_home/home-media";
import styles from "./_home/home.module.css";

export const metadata = pageMetadata("/", personal.name, `${personal.name}, ${personal.role} based in ${personal.location}. Explore selected projects, experience and learning interests.`);

export default function Home() {
  const githubProfile = contactLinks.find(({ kind }) => kind === "github")?.href;

  return (
    <div className={`site-container ${styles.home}`}>
      <div className={styles.grid}>
        <section className={styles.intro} aria-labelledby="intro-title">
          <p className={styles.location}><MapPin size={15} aria-hidden="true" /> {personal.location}</p>
          <h1 id="intro-title">{personal.name}</h1>
          <p className={styles.role}>{personal.role}</p>
          <p className={styles.introduction}>{homepage.introduction}</p>
          <div className={styles.actions}>
            <a href="#selected-work" className={buttonVariants()}>
              Explore work <ArrowDownRight aria-hidden="true" />
            </a>
            <Link href="/resume" className={buttonVariants({ variant: "outline" })}>
              Resume <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="selected-work" tabIndex={-1} className={styles.work} aria-labelledby="work-title">
          <Card className={styles.project}>
            <div className={styles.projectCopy}>
              <p className={styles.label}>Featured project</p>
              <h2 id="work-title">{featuredProject.title}</h2>
              <p>{featuredProject.description}</p>
              <Link className={styles.textLink} href={`/projects/${featuredProject.slug}`}>
                View case study <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <ProjectArt />
          </Card>
        </section>

        <Portrait />

        <div className={styles.background}>
          <Card className={styles.detail}>
            <h2 className={styles.label}><BriefcaseBusiness size={16} aria-hidden="true" /> Current role</h2>
            <p className={styles.detailTitle}>{personal.role}</p>
            <p className={styles.muted}>{currentEmployment.employer ?? "Employer details pending."}</p>
          </Card>
          <Card className={styles.detail}>
            <h2 className={styles.label}><GraduationCap size={18} aria-hidden="true" /> Education</h2>
            <p className={styles.detailTitle}>{education.degree}</p>
            <p className={styles.muted}>{education.university}</p>
            <p className={styles.dates}>{education.startYear}–{education.endYear}</p>
          </Card>
        </div>

        <div className={styles.support}>
          <Card className={styles.detail}>
            <h2 className={styles.label}><Code2 size={17} aria-hidden="true" /> Tech stack</h2>
            <p className={styles.detailTitle}>Built with</p>
            <ul className={styles.tags} aria-label="Technologies used in this portfolio">
              {portfolioStack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </Card>
          <Card className={`${styles.detail} ${styles.learning}`}>
            <h2 className={styles.label}><BookOpen size={17} aria-hidden="true" /> Learning interests</h2>
            <p className={styles.detailTitle}>{learning.topic}</p>
            <p className={styles.muted}>{learning.description}</p>
          </Card>
          <Card className={styles.detail}>
            <h2 className={styles.label}><GitBranch size={17} aria-hidden="true" /> GitHub activity</h2>
            <Suspense fallback={<p className={styles.muted}>Loading contribution activity…</p>}>
              <GitHubActivity verifiedProfile={githubProfile} />
            </Suspense>
          </Card>
        </div>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s get in touch</h2>
            {contactLinks.length === 0 && <p className={styles.muted}>Contact details are coming soon.</p>}
          </div>
          <div className={styles.actions}>
            {contactLinks.map(({ href, label }) => (
              <a key={href} href={href} className={buttonVariants({ variant: "outline" })}>{label}</a>
            ))}
            <Link href="/contact" className={buttonVariants()}>
              Contact <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
