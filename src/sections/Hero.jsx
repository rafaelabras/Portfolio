import { useLanguage } from '../i18n/LanguageContext';

export function Hero() {
  const { content } = useLanguage();
  const hero = content.hero;

  return (
    <section id="inicio" className="hero section-block">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{hero.name}</h1>
          <p className="role">{hero.role}</p>
          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              {hero.projectsAction}
            </a>
            <a className="button button-secondary" href="#contato">
              {hero.contactAction}
            </a>
          </div>
        </div>

        <div className="avatar-placeholder" aria-label={hero.avatarLabel}>
          <div className="avatar-head" />
          <div className="avatar-body" />
        </div>
      </div>
    </section>
  );
}

