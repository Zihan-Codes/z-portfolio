import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./editorial.module.css";

export function EditorialHeader({ title, children, className }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <header className={cn(styles.header, className)}>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
