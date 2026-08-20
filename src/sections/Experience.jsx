import { SectionTitle } from '../components/SectionTitle';

export function Experience() {
  return (
    <section id="experiencia" className="section-block">
      <div className="container narrow-container">
        <SectionTitle>Experiência</SectionTitle>

        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-marker" aria-hidden="true" />
            <p className="timeline-period">2024 — Atual</p>
            <h3>Desenvolvedor Front-End Júnior</h3>
            <p>Empresa ou instituição</p>
            <p>
              Espaço para descrever atividades, responsabilidades e tecnologias utilizadas.
            </p>
          </article>

          <article className="timeline-item">
            <span className="timeline-marker" aria-hidden="true" />
            <p className="timeline-period">2023</p>
            <h3>Projeto de extensão</h3>
            <p>Experiência acadêmica ou voluntária</p>
          </article>
        </div>
      </div>
    </section>
  );
}

