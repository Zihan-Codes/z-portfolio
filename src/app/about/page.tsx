import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { about } from "@/content/about";
import { education } from "@/content/education";
import { pageMetadata } from "@/lib/site-metadata";
import styles from "./about.module.css";

export const metadata = pageMetadata("/about", "About", about.introduction);

export default function AboutPage() {
  const { beyond } = about;

  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="About me">{about.introduction}</EditorialHeader>
      <div className={styles.layout}>
        <div className={styles.story}>
          {about.sections.map(({ title, paragraphs, photo }) => (
            <section key={title} className={photo ? styles.illustrated : undefined}>
              <div>
                <h2 className={editorial.sectionTitle}>{title}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {photo && (
                <figure className={styles.journeyPhoto}>
                  <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 640px) 152px, 144px" />
                </figure>
              )}
            </section>
          ))}
          <Link href="/experience" className={buttonVariants({ variant: "outline" })}>
            View experience <ArrowRight aria-hidden="true" />
          </Link>
          {!!(beyond?.paragraphs?.length || beyond?.photos?.length) && (
            <section className={styles.beyond}>
              <h2 className={editorial.sectionTitle}>Beyond the keyboard</h2>
              {beyond.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {beyond.photos?.map(({ src, alt, width, height, caption }) => (
                <figure key={src} className={styles.personalPhoto}>
                  <Image src={src} alt={alt} width={width} height={height} sizes="240px" />
                  {caption && <figcaption>{caption}</figcaption>}
                </figure>
              ))}
            </section>
          )}
        </div>
        <aside aria-labelledby="education-title">
          <Card className={styles.education}>
            <GraduationCap aria-hidden="true" size={26} />
            <h2 id="education-title" className={editorial.label}>Education</h2>
            {education.map(({ name, institution, status, period, details }) => (
              <section key={name}>
                <h3 className={editorial.sectionTitle}>{name}</h3>
                <p>{institution}</p>
                <p>{[status, period].filter(Boolean).join(" · ")}</p>
                {details && <p>{details.join(" · ")}</p>}
              </section>
            ))}
          </Card>
        </aside>
      </div>
    </div>
  );
}
