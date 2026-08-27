import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="site-footer" aria-label={content.footer.label}>
      <div className="container footer-content">
        <p>{content.footer.copyright}</p>
        <div className="footer-links" aria-label={content.footer.profilesLabel}>
          <span>GitHub</span>
          <span>LinkedIn</span>
        </div>
      </div>
    </footer>
  );
}

