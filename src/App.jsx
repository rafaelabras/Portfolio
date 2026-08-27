import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

function Portfolio() {
  const { content } = useLanguage();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">
        {content.app.skipToContent}
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}

