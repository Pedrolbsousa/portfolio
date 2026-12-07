"use client";

import { useState } from "react";
import { FiBox, FiCode, FiDatabase, FiTool } from "react-icons/fi";

const groups = [
  { id: "frontend", label: "Front-end", icon: FiCode, items: ["React", "TypeScript", "Next.js", "JavaScript", "Tailwind CSS", "HTML e CSS"] },
  { id: "backend", label: "Back-end", icon: FiBox, items: ["Node.js", "NestJS", "Express", "APIs REST"] },
  { id: "database", label: "Banco de dados", icon: FiDatabase, items: ["PostgreSQL", "MongoDB", "SQL", "Prisma"] },
  { id: "tools", label: "Ferramentas", icon: FiTool, items: ["Git", "GitHub", "Docker", "Vercel"] },
] as const;

type Filter = "all" | (typeof groups)[number]["id"];

export default function StackSection() {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <section id="stack" className="page-section section-muted" aria-labelledby="titulo-stack">
      <div className="shell">
        <div className="section-heading stack-heading">
          <div data-scroll-reveal>
            <h2 id="titulo-stack">Stack técnica</h2>
            <p className="body-muted">Tecnologias que uso para construir e publicar aplicações web.</p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar tecnologias" data-scroll-reveal="right">
            <button type="button" className="filter-button" aria-controls="stack-groups" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Todas</button>
            {groups.map(({ id, label }) => (
              <button key={id} type="button" className="filter-button" aria-controls="stack-groups" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
            ))}
          </div>
        </div>
        <div id="stack-groups" className="stack-grid" data-reveal-stagger>
          {groups.map(({ id, label, icon: Icon, items }) => (
            <article key={id} className="stack-card" data-scroll-reveal hidden={filter !== "all" && filter !== id}>
              <h3><Icon aria-hidden="true" /> {label}</h3>
              <ul className="tag-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
