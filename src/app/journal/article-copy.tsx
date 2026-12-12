"use client";

import { Check, Copy, Link2 } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import styles from "./journal.module.css";

export function ArticleCopy({ kind }: { kind: "code" | "link" }) {
  const [status, setStatus] = useState<"copied" | "failed">();
  const label = kind === "code" ? "Copy code" : "Copy article link";
  const Icon = status === "copied" ? Check : kind === "code" ? Copy : Link2;

  async function copy(event: MouseEvent<HTMLButtonElement>) {
    const url = new URL(window.location.href);
    url.hash = "";
    const value = kind === "code" ? event.currentTarget.closest("[data-code-block]")?.querySelector("code")?.textContent : url.href;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className={styles.copyControl}>
      <Button variant="outline" onClick={copy} aria-label={label}>
        <Icon aria-hidden="true" /> {status === "copied" ? "Copied" : label}
      </Button>
      <span role="status" className={status === "failed" ? styles.copyStatus : "sr-only"}>
        {status === "copied" ? (kind === "code" ? "Code copied." : "Article link copied.") :
          status === "failed" ? "Copy unavailable. Select and copy manually." : ""}
      </span>
    </span>
  );
}
