import Image from "next/image";
import { FiArrowDownRight } from "react-icons/fi";
import AboutSection from "./components/about/AboutSection";
import ContactSection from "./components/contato/ContactSection";
import ExperienceSection from "./components/experience/ExperienceSection";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import ScrollReveal from "./components/layout/ScrollReveal";
import ProjectGrid from "./components/projects/ProjectGrid";
import StackSection from "./components/stack/StackSection";

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <section className="page-section hero" id="inicio" aria-labelledby="titulo-principal">
          <div className="shell hero-grid">
            <div className="hero-copy" data-reveal-stagger>
              <p className="eyebrow hero-kicker" data-scroll-reveal>Portfólio <span aria-hidden="true" /></p>
              <div data-scroll-reveal>
                <h1 id="titulo-principal">Pedro Lima</h1>
                <p className="hero-role">Desenvolvedor Full Stack <span aria-hidden="true">·</span> Analista de Suporte de TI</p>
              </div>
              <p className="hero-lead" data-scroll-reveal>Da infraestrutura à interface, construo aplicações web de ponta a ponta.</p>
              <p className="body-muted" data-scroll-reveal>Minha trajetória de 8 anos em tecnologia combina suporte corporativo, redes e desenvolvimento web.</p>
              <div className="button-group hero-actions" data-scroll-reveal>
                <a className="button button-primary" href="#projetos">Explorar projetos <FiArrowDownRight aria-hidden="true" /></a>
                <a className="button button-secondary" href="#contato">Entrar em contato</a>
              </div>
            </div>
            <figure className="hero-frame" data-scroll-reveal="right">
              <div className="hero-art">
                <Image src="/portfolio/hero.webp" alt="Retrato editorial de Pedro Lima" fill preload sizes="(min-width: 1280px) 500px, (min-width: 900px) 42vw, 100vw" />
              </div>
              <figcaption className="hero-caption">
                <span className="eyebrow status"><span aria-hidden="true" /> Disponível para conversar</span>
                <span className="eyebrow hero-caption-detail">Web · APIs · Infraestrutura</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <AboutSection />
        <StackSection />
        <ProjectGrid />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
