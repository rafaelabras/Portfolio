import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="site-footer" aria-label={content.footer.label}>
      <div className="container footer-content">
        <p>{content.footer.copyright}</p>
        <div className="footer-links" aria-label={content.footer.profilesLabel}>
          <a
            href="https://github.com/GuilhermeHortaDias"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/guilherme-horta-dias-54283b248/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

