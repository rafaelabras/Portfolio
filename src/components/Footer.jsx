import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { content } = useLanguage();
  const { person } = content;

  return (
    <footer className="site-footer" aria-label={content.footer.label}>
      <div className="container footer-content">
        <p>{content.footer.copyright}</p>
        <div className="footer-links" aria-label={content.footer.profilesLabel}>
          <a
            href={person.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={person.linkedin}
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
