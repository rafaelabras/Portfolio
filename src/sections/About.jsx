import { SectionTitle } from '../components/SectionTitle';
import { useLanguage } from '../i18n/LanguageContext';

export function About() {
  const { content } = useLanguage();
  const currentContent = content.about;

  return (
    <section id="sobre" className="section-block">
      <div className="container">
        <SectionTitle>{currentContent.title}</SectionTitle>

        <div className="about-grid">
          <p className="section-copy">{currentContent.description}</p>

          <aside className="info-card" aria-label={currentContent.asideLabel}>
            {currentContent.details.map((detail) => (
              <div key={detail.label}>
                <strong>{detail.label}</strong>
                <span>{detail.value}</span>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

