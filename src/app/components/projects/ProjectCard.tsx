import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiCode, FiDatabase, FiGrid, FiLock, FiServer, FiUserCheck } from "react-icons/fi";
import type { Project } from "../../types/project";

function ProjectPreview({ slug }: { slug: Project["slug"] }) {
  if (slug === "k2p") {
    return (
      <figure className="project-visual access-visual">
        <div className="access-panel" aria-hidden="true">
          <div className="access-panel-header">
            <span><FiLock /> K2P</span>
            <span>Portaria</span>
          </div>
          <div className="access-panel-body">
            <div className="access-rail"><FiGrid /><FiUserCheck /><FiDatabase /></div>
            <div className="access-content">
              <strong>Controle de acesso</strong>
              <div className="access-tiles"><span>Moradores</span><span>Visitantes</span></div>
              <div className="access-history">
                <span>Histórico de acessos</span>
                <i /><i /><i />
              </div>
            </div>
          </div>
        </div>
        <figcaption className="eyebrow preview-caption">Ilustração do sistema</figcaption>
      </figure>
    );
  }

  if (slug === "kenzie-hub") {
    return (
      <div className="project-visual hub-visual" aria-hidden="true">
        <div className="hub-symbol"><FiCode /></div>
        <span>Kenzie Hub</span>
      </div>
    );
  }

  return (
    <figure className="project-visual pipeline-visual">
      <div className="pipeline-symbols" aria-hidden="true"><FiCode /><FiArrowRight /><FiServer /><FiArrowRight /><FiDatabase /></div>
      <figcaption className="eyebrow">Coleta · Processamento · Dados</figcaption>
    </figure>
  );
}

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { slug, title, category, description, details, technologies, liveUrl, githubUrl } = project;
  const headingId = "titulo-projeto-" + slug;

  return (
    <article className={"project-card" + (featured ? " project-featured" : "")} aria-labelledby={headingId} data-scroll-reveal>
      <ProjectPreview slug={slug} />
      <div className="project-copy">
        <p className="eyebrow section-label">{category}</p>
        <h3 id={headingId}>{title}</h3>
        <p className="body-muted">{description}</p>
        {details && (
          <dl className="project-details">
            {details.map(({ title, text }) => (
              <div key={title}><dt className="eyebrow">{title}</dt><dd className="body-muted">{text}</dd></div>
            ))}
          </dl>
        )}
        <ul className="tag-list" aria-label="Tecnologias">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        {(liveUrl || githubUrl) && (
          <div className="project-links">
            {liveUrl && <a className="text-link" href={liveUrl} target="_blank" rel="noreferrer" aria-label={"Ver demonstração de " + title}>Demonstração <FiArrowUpRight aria-hidden="true" /></a>}
            {githubUrl && <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer" aria-label={"Ver repositório de " + title}>GitHub <FaGithub aria-hidden="true" /></a>}
          </div>
        )}
      </div>
    </article>
  );
}
