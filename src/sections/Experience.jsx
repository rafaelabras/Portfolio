import { SectionTitle } from '../components/SectionTitle';
import { experiences } from '../data/experiences';

export function Experience() {
  return (
    <section id="experiencia" className="section-block">
      <div className="container narrow-container">
        <SectionTitle subtitle="Vivências fictícias organizadas de forma cronológica.">
          Experiência
        </SectionTitle>

        <ol className="timeline" aria-label="Linha do tempo de experiências">
          {experiences.map((experience) => (
            <li key={experience.id}>
              <article className="timeline-item">
                <span className="timeline-marker" aria-hidden="true" />
                <p className="timeline-period">{experience.period}</p>
                <h3>{experience.role}</h3>
                <p className="experience-organization">{experience.organization}</p>
                <p>{experience.description}</p>
                <ul
                  className="tag-list"
                  aria-label={`Competências de ${experience.role}`}
                >
                  {experience.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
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

