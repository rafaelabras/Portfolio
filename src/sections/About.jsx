import { SectionTitle } from '../components/SectionTitle';

export function About() {
  return (
    <section id="sobre" className="section-block">
      <div className="container">
        <SectionTitle>Sobre mim</SectionTitle>

        <div className="about-grid">
          <p className="section-copy">
            Sou estudante de Engenharia de Software e tenho interesse em desenvolvimento web,
            APIs e construção de aplicações que resolvam problemas reais. Este portfólio será
            utilizado para apresentar meus estudos, experiências e projetos.
          </p>

          <aside className="info-card" aria-label="Informações acadêmicas">
            <div>
              <strong>Formação</strong>
              <span>Engenharia de Software</span>
            </div>
            <div>
              <strong>Foco atual</strong>
              <span>Desenvolvimento Full Stack</span>
            </div>
            <div>
              <strong>Localização</strong>
              <span>Brasil</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

