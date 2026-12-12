import { pageMetadata } from "@/lib/site-metadata";
import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { about } from "@/content/about";
import { education } from "@/content/education";
import styles from "./about.module.css";

export const metadata = pageMetadata("/about", "About", about.introduction);

export default function AboutPage() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="About me">{about.introduction}</EditorialHeader>
      <div className={styles.layout}>
        <div className={styles.story}>
          <section>
            <h2 className={editorial.sectionTitle}>My journey</h2>
            <p>{about.journey}</p>
            <Link href="/experience" className={buttonVariants({ variant: "outline" })}>
              View experience <ArrowRight aria-hidden="true" />
            </Link>
          </section>
          <section>
            <h2 className={editorial.sectionTitle}>What I’m exploring</h2>
            <p>{about.interests}</p>
          </section>
          <section>
            <h2 className={editorial.sectionTitle}>Beyond the keyboard</h2>
            <p>{about.beyond}</p>
          </section>
        </div>
        <aside aria-labelledby="education-title">
          <Card className={styles.education}>
            <GraduationCap aria-hidden="true" size={26} />
            <h2 id="education-title" className={editorial.label}>Education</h2>
            <p className={editorial.sectionTitle}>{education.degree}</p>
            <p>{education.university}</p>
            <p className={editorial.label}>
              <time dateTime={String(education.startYear)}>{education.startYear}</time>
              {"–"}
              <time dateTime={String(education.endYear)}>{education.endYear}</time>
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
