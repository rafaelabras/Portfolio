import { useLanguage } from '../i18n/LanguageContext';

export function LanguageToggle() {
  const { language, setLanguage, content } = useLanguage();

  return (
    <div className="language-switch" aria-label={content.language.label}>
      <button
        type="button"
        aria-label={content.language.portuguese}
        aria-pressed={language === 'pt'}
        onClick={() => setLanguage('pt')}
      >
        PT
      </button>
      <button
        type="button"
        aria-label={content.language.english}
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
    </div>
  );
}
