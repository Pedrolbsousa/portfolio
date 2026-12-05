import Image from "next/image";
import { FiCode, FiLayers, FiTool } from "react-icons/fi";

const perspectives = [
  { title: "Tecnologia e suporte", text: "Diagnóstico, redes e manutenção de ambientes corporativos.", icon: FiTool },
  { title: "Front-end e back-end", text: "Interfaces responsivas, APIs REST e modelagem de dados.", icon: FiCode },
  { title: "Integrações", text: "Sistemas que conectam interfaces, serviços e dados com foco em manutenção.", icon: FiLayers },
];

export default function AboutSection() {
  return (
    <section id="sobre" className="page-section about-section" aria-labelledby="titulo-sobre">
      <div className="shell about-grid">
        <div className="about-image-column">
          <p className="eyebrow section-label">Sobre mim</p>
          <h2 id="titulo-sobre">Trajetória tech</h2>
          <div className="about-image">
            <Image src="/portfolio/about.webp" alt="Mesa de trabalho com dois monitores exibindo código" fill sizes="(min-width: 1280px) 500px, (min-width: 900px) 42vw, 100vw" />
          </div>
        </div>
        <div className="about-copy">
          <p className="section-lead">Comecei no suporte de TI. Hoje levo a experiência de manter sistemas em funcionamento para o desenvolvimento de aplicações web.</p>
          <p className="body-muted">Minha formação em Desenvolvimento Web Full Stack pela Kenzie Academy Brasil, os estudos em Sistemas da Informação e Design Gráfico e a vivência em suporte orientam como penso interfaces e integrações.</p>
          <ul className="perspective-list">
            {perspectives.map(({ title, text, icon: Icon }) => (
              <li key={title} className="perspective">
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p className="body-muted">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
