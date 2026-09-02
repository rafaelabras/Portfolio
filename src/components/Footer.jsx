import { useLanguage } from '../i18n/LanguageContext';

const LUCAS_GITHUB_URL = 'https://github.com/caslulu';
const LUCAS_LINKEDIN_URL = 'https://www.linkedin.com/in/lucasduarteedev/';

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="site-footer" aria-label={content.footer.label}>
      <div className="container footer-content">
        <p>{content.footer.copyright}</p>
        <div className="footer-links" aria-label={content.footer.profilesLabel}>
          <a
            href={LUCAS_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={LUCAS_LINKEDIN_URL}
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

