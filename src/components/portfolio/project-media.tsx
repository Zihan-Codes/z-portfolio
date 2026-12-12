import Image from "next/image";
import { Layers3 } from "lucide-react";
import type { ProjectImage } from "@/content/projects";
import { cn } from "@/lib/utils";
import styles from "./project-media.module.css";

export function ProjectMedia({
  cover, className, sizes,
}: {
  cover?: ProjectImage;
  className?: string;
  sizes: string;
}) {
  return (
    <div className={cn(styles.media, className)}>
      {cover ? (
        <Image src={cover.src} alt={cover.alt} sizes={sizes} fill />
      ) : (
        <Layers3 size={36} strokeWidth={1.4} aria-hidden="true" />
      )}
    </div>
  );
}
