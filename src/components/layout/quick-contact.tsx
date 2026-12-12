"use client";

import { MessageCircle, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { ContactIcon } from "@/components/portfolio/contact-links";
import { quickContactActions } from "@/content/socials";
import styles from "./quick-contact.module.css";

export function QuickContact() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const label = open ? "Close quick contact" : "Open quick contact";

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setOpen(false);
      if (root.current?.contains(document.activeElement)) toggle.current?.focus();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={toggle} type="button" className={styles.toggle} aria-label={label}
        title={label} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      </button>
      <ul id={panelId} className={styles.panel} data-open={open} inert={!open} aria-label="Quick contact actions" role="list">
        {quickContactActions.map(({ kind, label, href, detail }) => (
          <li key={kind}>
            <a className={styles.action} href={href} title={detail} onClick={() => {
              setOpen(false);
              toggle.current?.focus();
            }}>
              <ContactIcon kind={kind} size={18} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
