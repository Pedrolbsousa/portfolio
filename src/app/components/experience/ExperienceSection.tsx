"use client";

import { type PointerEvent, type ToggleEvent, useEffect, useRef, useState } from "react";

type Experience = {
  id: string;
  title: string;
  organization: string;
  period?: string;
  detail: string;
};

const experience: Experience[] = [
  {
    id: "porvir-cientifico",
    title: "Assistente de Informática",
    organization: "Sociedade Porvir Científico",
    period: "Desde nov. 2026",
    detail: "Apoio às rotinas de informática, com atendimento a usuários e suporte no uso de sistemas e equipamentos.",
  },
  {
    id: "cleversystems",
    title: "Técnico de Suporte em TI",
    organization: "CleverSystems Informática e Publicidade",
    period: "Ago. 2024 – out. 2026",
    detail: "Suporte técnico a usuários, com diagnóstico de falhas e auxílio na configuração de sistemas e equipamentos de TI.",
  },
  {
    id: "positivo",
    title: "Analista de Suporte Júnior",
    organization: "Positivo S+ Soluções em TI",
    period: "Mai. 2022 – jul. 2022",
    detail: "Atendimento a chamados de suporte de TI, com análise inicial de problemas e orientação aos usuários.",
  },
  {
    id: "s4ti",
    title: "Técnico em Manutenção de Equipamentos de Informática",
    organization: "S4TI – Soluções em Tecnologia",
    period: "Abr. 2021 – set. 2021",
    detail: "Diagnóstico e manutenção de equipamentos de informática, com identificação de falhas de hardware.",
  },
  {
    id: "dj-informatica",
    title: "Atendente",
    organization: "D&J Soluções em Informática",
    period: "Nov. 2020 – jan. 2021",
    detail: "Atendimento ao cliente e orientação sobre os serviços de informática oferecidos pela empresa.",
  },
  {
    id: "mr-telecomunicacoes",
    title: "Auxiliar de Instalação e Manutenção",
    organization: "MR Serviços Telecomunicações",
    period: "Out. 2019 – nov. 2019",
    detail: "Apoio à equipe técnica na instalação e na manutenção de infraestrutura de telecomunicações.",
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
  const [scrollIndex, setScrollIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const activeIndex = hoverIndex ?? scrollIndex;
  const lineIndex = Math.max(scrollIndex, activeIndex);
  const pulsingSegment = Math.max(0, activeIndex - 1);

  function followCursor(event: PointerEvent<HTMLOListElement>) {
    const viewport = scrollArea.current;
    if (!viewport || event.pointerType === "touch") return;

    const list = event.currentTarget;
    const items = Array.from(list.children);
    const pointedItem = event.target instanceof Element ? event.target.closest("li") : null;

    if (pointedItem?.parentElement === list) {
      setHoverIndex(items.indexOf(pointedItem));
      return;
    }

    const viewportBounds = viewport.getBoundingClientRect();
    let closestIndex: number | null = null;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const marker = item.querySelector(".timeline-marker")?.getBoundingClientRect();
      if (!marker || marker.bottom <= viewportBounds.top || marker.top >= viewportBounds.bottom) return;

      const distance = Math.abs(event.clientY - (marker.top + marker.bottom) / 2);
      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setHoverIndex(closestIndex);
  }

  function showOpenCard(event: ToggleEvent<HTMLDetailsElement>) {
    const viewport = scrollArea.current;
    const item = event.currentTarget.parentElement;
    if (event.newState !== "open" || !viewport || !item) return;

    const { scrollTop, clientHeight } = viewport;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;

    if (top < scrollTop) {
      viewport.scrollTop = top;
    } else if (bottom > scrollTop + clientHeight) {
      viewport.scrollTop = Math.min(top, bottom - clientHeight);
    }
  }

  useEffect(() => {
    const viewport = scrollArea.current;
    const list = timeline.current;
    if (!viewport || !list) return;

    const items = Array.from(list.querySelectorAll<HTMLLIElement>(":scope > li"));
    const visibleSummaries = Array.from(list.querySelectorAll<HTMLElement>(".timeline-summary")).slice(0, 3);
    const lastItem = items.at(-1);
    if (!lastItem) return;

    const fitThreeItems = () => {
      const { paddingBlockStart, paddingBlockEnd, rowGap } = getComputedStyle(list);
      const padding = parseFloat(paddingBlockStart) + parseFloat(paddingBlockEnd);
      const gaps = parseFloat(rowGap) * (visibleSummaries.length - 1);
      const height = visibleSummaries.reduce((total, summary) => total + parseFloat(getComputedStyle(summary).height), padding + gaps);
      viewport.style.setProperty("--timeline-visible-height", `${Math.ceil(height)}px`);
    };

    const followScroll = () => {
      const { scrollTop, clientHeight } = viewport;
      const viewportBottom = scrollTop + clientHeight;
      const scrollDistance = Math.max(1, viewport.scrollHeight - clientHeight);
      const position = (scrollTop / scrollDistance) * lastItem.offsetTop;
      const bounds = items.map((item) => ({
        item,
        top: item.offsetTop,
        height: item.offsetHeight,
      }));
      const index = bounds.findIndex(({ top }, index) => {
        const nextItem = bounds[index + 1];
        return !nextItem || position < (top + nextItem.top) / 2;
      });
      setScrollIndex(index);

      for (const { item, top, height } of bounds) {
        const visibleHeight = Math.min(top + height, viewportBottom) - Math.max(top, scrollTop);
        const fadeDistance = Math.max(1, Math.min(48, height));
        const opacity = Math.min(1, Math.max(0, visibleHeight / fadeDistance));
        const slide = (top < scrollTop ? -12 : 12) * (1 - opacity);

        item.style.setProperty("--timeline-card-opacity", opacity.toFixed(3));
        item.style.setProperty("--timeline-card-slide", `${slide.toFixed(2)}px`);
      }
    };

    const handleScroll = () => {
      setHoverIndex(null);
      followScroll();
    };

    const observer = new ResizeObserver(() => {
      fitThreeItems();
      followScroll();
    });
    observer.observe(list);
    items.forEach((item) => observer.observe(item));
    viewport.addEventListener("scroll", handleScroll, { passive: true });
    fitThreeItems();

    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section id="experiencia" className="page-section section-muted" aria-labelledby="titulo-experiencia">
      <div className="shell experience-grid">
        <div className="section-heading" data-scroll-reveal>
          <p className="eyebrow section-label">Experiência profissional</p>
          <h2 id="titulo-experiencia">Linha do tempo</h2>
          <p className="body-muted">Minha trajetória em telecomunicações, manutenção, suporte de TI e desenvolvimento web.</p>
          <p id="orientacao-experiencia" className="body-muted">Role a lista para ver as {experience.length} experiências. Selecione um cargo para ler o resumo.</p>
        </div>
        <div
          className="timeline-scroll"
          ref={scrollArea}
          data-scroll-reveal="right"
          role="region"
          aria-label="Histórico de experiências"
          aria-describedby="orientacao-experiencia"
          tabIndex={0}
        >
          <ol
            className="timeline"
            ref={timeline}
            onPointerMove={followCursor}
            onPointerLeave={() => setHoverIndex(null)}
          >
            {experience.map(({ id, title, organization, period, detail }, index) => (
              <li
                key={id}
                data-active={index === activeIndex ? "" : undefined}
                data-reached={index <= scrollIndex ? "" : undefined}
                data-line-lit={index < lineIndex ? "" : undefined}
                data-line-pulse={index === pulsingSegment ? "" : undefined}
              >
                <span className="timeline-marker" aria-hidden="true" />
                <details className="timeline-card" name="historico-experiencias" onToggle={showOpenCard}>
                  <summary className="timeline-summary">
                    <span className="timeline-heading">
                      <span className="timeline-title">{title}</span>
                      {period && <span className="eyebrow">{period}</span>}
                    </span>
                    <span className="body-muted">{organization}</span>
                  </summary>
                  <p className="timeline-detail body-muted">{detail}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
