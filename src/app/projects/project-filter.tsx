"use client";

import { useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/content/projects";
import styles from "./projects.module.css";

export function ProjectFilter({
  entries, categories,
}: {
  categories: Readonly<Record<ProjectCategory, string>>;
  entries: readonly { slug: string; category?: ProjectCategory; card: ReactNode }[];
}) {
  const filters = [["all", "All"], ...Object.entries(categories)] as const;
  const [filter, setFilter] = useState("all");
  const visible = entries.filter(({ category }) => filter === "all" || category === filter);

  return (
    <>
      <div className={styles.filterBar}>
        <fieldset className={styles.filters}>
          <legend className="sr-only">Filter projects by category</legend>
          {filters.map(([value, label]) => (
            <label key={value}>
              <input type="radio" name="project-category" value={value} className="sr-only"
                checked={filter === value} onChange={() => setFilter(value)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <p role="status" className={styles.count}>{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      {visible.length > 0 ? (
        <ul className={styles.grid} role="list">
          {visible.map(({ slug, card }) => <li key={slug}>{card}</li>)}
        </ul>
      ) : (
        <p className={styles.empty}>There are no published projects in this category.</p>
      )}
    </>
  );
}
