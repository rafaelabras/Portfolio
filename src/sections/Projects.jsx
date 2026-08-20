import { SectionTitle } from '../components/SectionTitle';
import { projects } from '../data/projects';

export function Projects() {
  return (
    <section id="projetos" className="section-block section-muted">
      <div className="container">
        <SectionTitle subtitle="Primeiros projetos que serão documentados no portfólio.">
          Projetos
        </SectionTitle>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-image" aria-hidden="true">
                Prévia do projeto
              </div>
              <div className="project-content">
                <span className="project-year">{project.year}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label="Tecnologias">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

