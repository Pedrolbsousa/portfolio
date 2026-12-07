"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiActivity, FiMenu, FiX } from "react-icons/fi";
import { contact, sections } from "@/data/profile";
import Brand from "./Brand";
import { getTheme, isMotionReduced, subscribePreferences, toggleMotion, toggleTheme } from "./preferences";

const initialTheme = () => "dark" as const;
const initialMotion = () => false;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const theme = useSyncExternalStore(subscribePreferences, getTheme, initialTheme);
  const reduced = useSyncExternalStore(subscribePreferences, isMotionReduced, initialMotion);

  useEffect(() => {
    const bar = progress.current;
    if (!bar) return;

    const updateProgress = () => {
      const page = document.documentElement;
      const distance = page.scrollHeight - page.clientHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      bar.style.transform = `scaleX(${fraction})`;
    };

    const sizeObserver = new ResizeObserver(updateProgress);
    sizeObserver.observe(document.body);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      sizeObserver.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }

    window.addEventListener("keydown", closeWithEscape);
    return () => window.removeEventListener("keydown", closeWithEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="shell header-row" data-header-reveal>
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button
            className="theme-switch"
            type="button"
            role="switch"
            aria-label="Modo escuro"
            aria-checked={theme === "dark"}
            title={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}
            onClick={toggleTheme}
          >
            <span className="theme-switch-track" aria-hidden="true">
              <span className="theme-switch-clouds" />
              <span className="theme-switch-stars" />
              <span className="theme-switch-orb" />
            </span>
          </button>
          <button className="icon-button" type="button" aria-label="Movimento reduzido" aria-pressed={reduced} title="Alternar movimento reduzido" onClick={toggleMotion}>
            <FiActivity aria-hidden="true" />
          </button>
          <a className="icon-button header-social" aria-label="GitHub de Pedro Lima" href={contact.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /></a>
          <a className="icon-button header-social" aria-label="LinkedIn de Pedro Lima" href={contact.linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /></a>
          <button className="icon-button menu-toggle" type="button" ref={menuButton} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-controls="mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav className="mobile-nav shell" id="mobile-nav" hidden={!menuOpen} aria-label="Navegação móvel" data-scroll-reveal="right">
        {sections.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <div className="scroll-track" aria-hidden="true"><div ref={progress} /></div>
    </header>
  );
}
