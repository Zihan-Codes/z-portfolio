import type { ReactNode } from "react";
import styles from "./editorial.module.css";

export function EditorialHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className={styles.header}>
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  );
}
