import { SectionTitle } from '../components/SectionTitle';
import { experiencesByLanguage } from '../data/experiences';
import { useLanguage } from '../i18n/LanguageContext';

export function Experience() {
  const { language, content } = useLanguage();
  const experiences = experiencesByLanguage[language];
  const section = content.experience;

  return (
    <section id="experiencia" className="section-block">
      <div className="container narrow-container">
        <SectionTitle subtitle={section.subtitle}>
          {section.title}
        </SectionTitle>

        <ol className="timeline" aria-label={section.timelineLabel}>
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
                  aria-label={`${section.skillsLabel} ${experience.role}`}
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

