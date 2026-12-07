import { featuredProject, projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section id="projetos" className="page-section" aria-labelledby="titulo-projetos">
      <div className="shell">
        <div className="section-heading" data-scroll-reveal>
          <p className="eyebrow section-label">Projetos selecionados</p>
          <h2 id="titulo-projetos" className="large-heading">Sistemas e estudos</h2>
        </div>
        <ProjectCard project={featuredProject} featured />
        <div className="secondary-projects" data-reveal-stagger>
          {projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
        </div>
      </div>
    </section>
  );
}
