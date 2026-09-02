import { SectionTitle } from '../components/SectionTitle';
import { projectsByLanguage } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';

export function Projects() {
  const { language, content } = useLanguage();
  const projects = projectsByLanguage[language];
  const section = content.projects;

  return (
    <section id="projetos" className="section-block section-muted">
      <div className="container">
        <SectionTitle subtitle={section.subtitle}>
          {section.title}
        </SectionTitle>

        <ol className="project-timeline" aria-label={section.timelineLabel}>
          {projects.map((project) => (
            <li className="project-timeline-item" key={project.id}>
              <span className="project-timeline-marker" aria-hidden="true" />
              <article className="project-card">
                <p className="project-year">{project.period}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label={`${section.technologiesLabel} ${project.title}`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                {project.repositoryUrl && (
                  <a
                    className="project-repository-link"
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {section.repositoryLabel}
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

