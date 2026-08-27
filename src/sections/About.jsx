import { useState } from 'react';
import { SectionTitle } from '../components/SectionTitle';

const content = {
  pt: {
    title: 'Sobre mim',
    description:
      'Sou estudante de Engenharia de Software e tenho interesse em desenvolvimento web, APIs e construção de aplicações que resolvam problemas reais. Este portfólio apresenta exemplos genéricos de estudos, experiências e projetos.',
    asideLabel: 'Informações acadêmicas',
    details: [
      { label: 'Formação', value: 'Engenharia de Software' },
      { label: 'Foco atual', value: 'Desenvolvimento Full Stack' },
      { label: 'Localização', value: 'Brasil' },
    ],
  },
  en: {
    title: 'About me',
    description:
      'I am a Software Engineering student interested in web development, APIs, and building applications that solve real problems. This portfolio presents generic examples of studies, experience, and projects.',
    asideLabel: 'Academic information',
    details: [
      { label: 'Education', value: 'Software Engineering' },
      { label: 'Current focus', value: 'Full Stack Development' },
      { label: 'Location', value: 'Brazil' },
    ],
  },
};

export function About() {
  const [language, setLanguage] = useState('pt');
  const currentContent = content[language];

  return (
    <section id="sobre" className="section-block" lang={language === 'pt' ? 'pt-BR' : 'en'}>
      <div className="container">
        <div className="about-heading-row">
          <SectionTitle>{currentContent.title}</SectionTitle>

          <div className="language-switch" aria-label="Selecionar idioma">
            <button
              type="button"
              aria-label="Português"
              aria-pressed={language === 'pt'}
              onClick={() => setLanguage('pt')}
            >
              PT
            </button>
            <button
              type="button"
              aria-label="English"
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
        </div>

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

