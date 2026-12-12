"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import type { SearchResult } from "@/lib/search-index";
import styles from "./command-palette.module.css";

export function CommandPalette({ entries, beforeOpen }: { entries: readonly SearchResult[]; beforeOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const { setTheme } = useTheme();

  const normalized = query.trim().toLowerCase();
  const terms = normalized.split(/\s+/).filter(Boolean);
  const results = (normalized ? entries.filter(({ label, kind, keywords }) => {
    const searchable = `${label} ${kind} ${keywords ?? ""}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  }).sort((a, b) => Number(b.label.toLowerCase().startsWith(normalized)) - Number(a.label.toLowerCase().startsWith(normalized))) : entries).slice(0, 12);

  const open = useCallback(() => {
    if (!dialog.current?.open) {
      beforeOpen();
      setQuery("");
      setActive(0);
      dialog.current?.showModal();
    }
    input.current?.focus();
  }, [beforeOpen]);

  useEffect(() => {
    function onShortcut(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.repeat) return;
      event.preventDefault();
      open();
    }

    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, [open]);

  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  function run(result: SearchResult) {
    dialog.current?.close();
    if (result.kind === "Action") setTheme(result.theme);
    else router.push(result.href);
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current) => (current + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const result = results[active];
      if (result) run(result);
    }
  }

  return (
    <>
      <Button variant="outline" size="icon" className="site-search" aria-label="Search portfolio" title="Search portfolio (Ctrl+K or ⌘K)"
        aria-keyshortcuts="Control+K Meta+K" aria-haspopup="dialog" aria-controls="portfolio-search" onClick={open}>
        <Search aria-hidden="true" />
      </Button>
      <dialog ref={dialog} id="portfolio-search" className={styles.palette} aria-labelledby="search-title">
        <div className={styles.heading}>
          <h2 id="search-title">Search portfolio</h2>
          <Button variant="ghost" size="icon" aria-label="Close search" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </Button>
        </div>
        <div className={styles.inputRow}>
          <Search size={19} aria-hidden="true" />
          <input ref={input} type="text" role="combobox" aria-label="Search portfolio content and actions"
            aria-autocomplete="list" aria-expanded={results.length > 0} aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-option-${active}` : undefined}
            placeholder="Search pages, projects…" autoComplete="off" value={query}
            onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={onInputKeyDown} />
        </div>
        <p role="status" className={results.length ? "sr-only" : styles.empty}>
          {results.length ? `${results.length} results shown` : "No results. Try a different search."}
        </p>
        <ul ref={list} id="search-results" className={styles.results} role="listbox" aria-label="Search results" hidden={!results.length}>
          {results.map((result, index) => (
            <li key={result.id} id={`search-option-${index}`} role="option" aria-selected={active === index}
              onClick={() => run(result)}>
              <span>{result.label} <small>{result.kind}</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
