import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness,
  Code2, GraduationCap, MapPin,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/site-metadata";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BrandIcon } from "@/components/portfolio/brand-icon";
import { TechnologyIcon } from "@/components/portfolio/technology-icon";
import { OrganizationLogo } from "@/components/portfolio/organization-logo";
import { learningJourneyId } from "@/content/about";
import { upcoming, undergraduate, universityOfMoratuwa } from "@/content/education";
import { currentEmployment } from "@/content/experience";
import { homepage } from "@/content/home";
import { personal } from "@/content/personal";
import { featuredProject } from "@/content/projects";
import { learning, homepageCoreStack } from "@/content/skills";
import { ContactLinks } from "@/components/portfolio/contact-links";
import { GitHubActivity } from "./_home/github-activity";
import { Portrait, ProjectArt } from "./_home/home-media";
import styles from "./_home/home.module.css";

export const metadata = pageMetadata("/", personal.name, `${personal.name}, ${personal.role} based in ${personal.location}. ${personal.focus}.`);

export default function Home() {
  return (
    <div className={`site-container ${styles.home}`}>
      <div className={styles.grid}>
        <section className={styles.intro} aria-labelledby="intro-title">
          <p className={styles.location}><MapPin size={15} aria-hidden="true" /> {personal.location} · {personal.workArrangement}</p>
          <h1 id="intro-title">{personal.name}</h1>
          <p className={styles.role}>{personal.role}</p>
          <p className={styles.tagline}>{homepage.tagline}</p>
          <p className={styles.introduction}>{homepage.introduction}</p>
          <div className={styles.actions}>
            <a href="#selected-work" className={buttonVariants()}>
              Explore work <ArrowDownRight aria-hidden="true" />
            </a>
            <Link href="/resume" className={buttonVariants({ variant: "outline" })}>
              Resume <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ContactLinks className={styles.socials} />
        </section>

        <Portrait />

        <Card className={`${styles.detail} ${styles.current} ${styles.employment}`}>
          <h2 className={styles.label}><BriefcaseBusiness size={16} aria-hidden="true" /> Current role</h2>
          <div className={styles.organization}>
            <OrganizationLogo name={currentEmployment.employer} logo={currentEmployment.logo} />
            <div>
              <p className={styles.detailTitle}>{currentEmployment.employer}</p>
              <p className={styles.muted}>{currentEmployment.title}</p>
            </div>
          </div>
        </Card>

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

        <Card className={`${styles.detail} ${styles.education}`}>
          <h2 className={styles.label}><GraduationCap size={18} aria-hidden="true" /> Education</h2>
          <div className={styles.organization}>
            <OrganizationLogo name={universityOfMoratuwa.name} logo={universityOfMoratuwa.logo} />
            <div>
              <p className={styles.detailTitle}>{undergraduate.name}</p>
              <p className={styles.muted}>{undergraduate.institution}</p>
              <p className={styles.dates}>{undergraduate.period}</p>
            </div>
          </div>
        </Card>

        <div className={styles.support}>
          <Card className={styles.detail}>
            <h2 className={styles.label}><Code2 size={17} aria-hidden="true" /> Core technologies</h2>
            <ul className={styles.coreGrid} aria-label="Core engineering technologies" role="list">
              {homepageCoreStack.map((technology) => (
                <li key={technology}>
                  <TechnologyIcon name={technology} size={24} />
                  <span>{technology}</span>
                </li>
              ))}
            </ul>
            <Link href="/stack" className={styles.textLink}>
              Explore my tech stack <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Card>
          <Card className={`${styles.detail} ${styles.learning}`}>
            <h2 className={styles.label}><BookOpen size={17} aria-hidden="true" /> Currently exploring</h2>
            <p className={styles.detailTitle}>{learning.topic}</p>
            <p className={styles.muted}>{learning.description}</p>
            <div className={styles.qualification}>
              <h3>{upcoming.name}</h3>
              <p className={styles.muted}>{upcoming.institution}</p>
              <p className={styles.muted}>{upcoming.status} · {upcoming.period}</p>
            </div>
            <svg className={styles.learningArt} viewBox="0 0 220 92" fill="none" aria-hidden="true">
              <path d="M20 46 75 18m-55 28 55 28m0-56 70 28m-70 28 70-28m0 0 55-28m-55 28 55 28M75 18v56m125-56v56" stroke="currentColor" strokeWidth="1.5" />
              <g fill="currentColor">
                <circle cx="20" cy="46" r="4" /><circle cx="75" cy="18" r="5" />
                <circle cx="75" cy="74" r="4" /><circle cx="145" cy="46" r="6" />
                <circle cx="200" cy="18" r="4" /><circle cx="200" cy="74" r="5" />
              </g>
            </svg>
            <Link href={`/about#${learningJourneyId}`} className={styles.textLink}>
              My learning journey <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Card>
          <Card className={styles.detail}>
            <h2 className={styles.label}><BrandIcon src="/images/brands/github.svg" size={17} /> GitHub activity</h2>
            <Suspense fallback={<p className={styles.muted}>Loading contribution activity…</p>}>
              <GitHubActivity />
            </Suspense>
          </Card>
        </div>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s get in touch</h2>
          </div>
          <div className={styles.actions}>
            <Link href="/contact" className={buttonVariants()}>
              Contact <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
