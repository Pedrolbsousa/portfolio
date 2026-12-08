"use client";

import Image from "next/image";
import { useId, useState } from "react";

const screens = [
  {
    label: "Painel",
    src: "/portfolio/k2p-dashboard.png",
    alt: "Painel da portaria do K2P com autorizações, encomendas e eventos",
  },
  {
    label: "Login",
    src: "/portfolio/k2p-login.png",
    alt: "Tela de login do K2P Portaria com formulário de acesso",
  },
];

export default function K2PPreview() {
  const [screen, setScreen] = useState(screens[0]);
  const screenId = useId();

  return (
    <figure className="project-visual access-visual">
      <div id={screenId} className="access-screen" aria-live="polite">
        <Image
          key={screen.src}
          src={screen.src}
          alt={screen.alt}
          fill
          sizes="(max-width: 719px) 100vw, (min-width: 1280px) 710px, 55vw"
        />
      </div>
      <div className="access-controls" role="group" aria-label="Telas do K2P">
        {screens.map((preview) => (
          <button
            key={preview.src}
            type="button"
            className="filter-button"
            aria-controls={screenId}
            aria-pressed={preview === screen}
            onClick={() => setScreen(preview)}
          >
            {preview.label}
          </button>
        ))}
      </div>
    </figure>
  );
}
