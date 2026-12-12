"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { ArchitectureGraph } from "@/content/architecture";
import styles from "./architecture-diagram.module.css";

export function ArchitectureDiagram({ graph }: { graph: ArchitectureGraph }) {
  const [selected, setSelected] = useState(graph.nodes[0]?.id);
  const current = graph.nodes.find(({ id }) => id === selected);
  if (!current) return null;

  const labels = new Map(graph.nodes.map(({ id, label }) => [id, label]));
  const connections = graph.connections.filter(({ from, to }) =>
    (from === selected || to === selected) && labels.has(from) && labels.has(to),
  );
  const connected = new Set(connections.flatMap(({ from, to }) => [from, to]));

  return (
    <figure className={styles.diagram}>
      <figcaption>Select a component to see its role and connections.</figcaption>
      <ul className={styles.nodes} aria-label="Architecture components" role="list">
        {graph.nodes.map(({ id, label }) => (
          <li key={id}>
            <button type="button" aria-pressed={selected === id} data-connected={connected.has(id)}
              onClick={() => setSelected(id)}>{label}</button>
          </li>
        ))}
      </ul>
      <div className={styles.detail} aria-live="polite">
        <h3>{current.label}</h3>
        <p>{current.description}</p>
        {connections.length > 0 && (
          <ul className={styles.connections} aria-label="Connections" role="list">
            {connections.map(({ from, to, label }) => (
              <li key={`${from}-${to}-${label}`}>
                <span>{labels.get(from)} <ArrowRight aria-label="to" size={14} /> {labels.get(to)}</span>
                <small>{label}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </figure>
  );
}
