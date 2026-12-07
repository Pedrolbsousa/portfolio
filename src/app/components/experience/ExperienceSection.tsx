"use client";

import { useEffect, useRef } from "react";

type Experience = {
  id: string;
  title: string;
  organization: string;
  period?: string;
  detail?: string;
};

const experience: Experience[] = [
  {
    id: "porvir-cientifico",
    title: "Assistente de Informática",
    organization: "Sociedade Porvir Científico",
    period: "Desde nov. 2026",
  },
  {
    id: "cleversystems",
    title: "Técnico de Suporte em TI",
    organization: "CleverSystems Informática e Publicidade",
    period: "Ago. 2024 – out. 2026",
  },
  {
    id: "positivo",
    title: "Analista de Suporte Júnior",
    organization: "Positivo S+ Soluções em TI",
    period: "Mai. 2022 – jul. 2022",
  },
  {
    id: "s4ti",
    title: "Técnico em Manutenção de Equipamentos de Informática",
    organization: "S4TI – Soluções em Tecnologia",
    period: "Abr. 2021 – set. 2021",
  },
  {
    id: "dj-informatica",
    title: "Atendente",
    organization: "D&J Soluções em Informática",
    period: "Nov. 2020 – jan. 2021",
  },
  {
    id: "mr-telecomunicacoes",
    title: "Auxiliar de Instalação e Manutenção",
    organization: "MR Serviços Telecomunicações",
    period: "Out. 2019 – nov. 2019",
  },
  {
    id: "estrutural-empreendimentos",
    title: "Analista de Suporte",
    organization: "Estrutural Empreendimentos",
    detail: "Suporte a sistemas Windows, configuração de hardware e manutenção de redes corporativas.",
  },
];

export default function ExperienceSection() {
  const scrollArea = useRef<HTMLDivElement>(null);
  const timeline = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const viewport = scrollArea.current;
    const list = timeline.current;
    if (!viewport || !list) return;

    const visibleItems = Array.from(list.children).slice(0, 3);
    const lastVisibleItem = visibleItems.at(-1);
    if (!lastVisibleItem) return;

    const fitThreeItems = () => {
      const height = lastVisibleItem.getBoundingClientRect().bottom - list.getBoundingClientRect().top;
      viewport.style.setProperty("--timeline-visible-height", `${Math.ceil(height)}px`);
    };

    const observer = new ResizeObserver(fitThreeItems);
    observer.observe(list);
    visibleItems.forEach((item) => observer.observe(item));
    fitThreeItems();

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experiencia" className="page-section section-muted" aria-labelledby="titulo-experiencia">
      <div className="shell experience-grid">
        <div className="section-heading">
          <p className="eyebrow section-label">Experiência profissional</p>
          <h2 id="titulo-experiencia">Linha do tempo</h2>
          <p className="body-muted">Minha trajetória em telecomunicações, manutenção, suporte de TI e desenvolvimento web.</p>
          <p id="orientacao-experiencia" className="body-muted">Role a lista para ver as {experience.length} experiências.</p>
        </div>
        <div
          className="timeline-scroll"
          ref={scrollArea}
          role="region"
          aria-label="Histórico de experiências"
          aria-describedby="orientacao-experiencia"
          tabIndex={0}
        >
          <ol className="timeline" ref={timeline}>
            {experience.map(({ id, title, organization, period, detail }) => (
              <li key={id}>
                <div className="timeline-heading">
                  <h3>{title}</h3>
                  {period && <span className="eyebrow">{period}</span>}
                </div>
                <p className="body-muted">{organization}</p>
                {detail && <p className="body-muted">{detail}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
