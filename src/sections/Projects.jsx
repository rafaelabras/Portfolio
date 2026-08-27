import { SectionTitle } from '../components/SectionTitle';
import { projects } from '../data/projects';

export function Projects() {
  return (
    <section id="projetos" className="section-block section-muted">
      <div className="container">
        <SectionTitle subtitle="Uma seleção de projetos fictícios organizada por período.">
          Projetos
        </SectionTitle>

        <ol className="project-timeline" aria-label="Linha do tempo de projetos">
          {projects.map((project) => (
            <li className="project-timeline-item" key={project.id}>
              <span className="project-timeline-marker" aria-hidden="true" />
              <article className="project-card">
                <p className="project-year">{project.period}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label={`Tecnologias de ${project.title}`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

