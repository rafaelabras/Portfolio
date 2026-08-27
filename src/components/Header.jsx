import { useLanguage } from '../i18n/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const { content } = useLanguage();
  const navigation = [
    { label: content.navigation.home, href: '#inicio' },
    { label: content.navigation.about, href: '#sobre' },
    { label: content.navigation.projects, href: '#projetos' },
    { label: content.navigation.experience, href: '#experiencia' },
    { label: content.navigation.contact, href: '#contato' },
  ];

  return (
    <header className="site-header">
      <div className="container header-content">
        <a className="brand" href="#inicio" aria-label={content.navigation.brandLabel}>
          Portfólio<span>.</span>
        </a>

        <nav aria-label={content.navigation.label}>
          <ul className="navigation">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-utilities">
          <LanguageToggle />
          <ThemeToggle labels={content.theme} />
        </div>
      </div>
    </header>
  );
}

