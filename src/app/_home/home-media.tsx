import Image from "next/image";
import { ProjectMedia } from "@/components/portfolio/project-media";
import { homepage } from "@/content/home";
import { featuredProject } from "@/content/projects";
import styles from "./home.module.css";

export function Portrait() {
  const { portrait } = homepage;

  return (
    <figure className={styles.portrait}>
      <Image
        src={portrait.src}
        alt={portrait.alt}
        fill
        sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 38vw, calc(100vw - 2rem)"
      />
    </figure>
  );
}

export function ProjectArt() {
  return (
    <ProjectMedia image={featuredProject.preview} illustration={featuredProject.illustration}
      className={styles.projectArt} sizes="(min-width: 1280px) 365px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw" />
  );
}
