import Image from "next/image";
import { ProjectMedia } from "@/components/portfolio/project-media";
import { homepage } from "@/content/home";
import { personal } from "@/content/personal";
import { featuredProject } from "@/content/projects";
import styles from "./home.module.css";

export function Portrait() {
  const { portrait } = homepage;

  return (
    <figure className={styles.portrait}>
      {portrait ? (
        <Image src={portrait.src} alt={portrait.alt} fill sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 38vw, 100vw" />
      ) : (
        <>
          <span className={styles.portraitMark} aria-hidden="true">
            {personal.name.split(" ").map((name) => name[0]).join("")}
          </span>
          <figcaption>Portrait pending</figcaption>
        </>
      )}
    </figure>
  );
}

export function ProjectArt() {
  return (
    <ProjectMedia image={featuredProject.preview} illustration={featuredProject.illustration}
      className={styles.projectArt} sizes="(min-width: 1280px) 365px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw" />
  );
}
