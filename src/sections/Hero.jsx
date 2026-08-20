export function Hero() {
  return (
    <section id="inicio" className="hero section-block">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Olá, eu sou</p>
          <h1>[SEU NOME]</h1>
          <p className="role">Desenvolvedor de Software</p>
          <p className="hero-description">
            Transformo ideias em aplicações simples, funcionais e bem estruturadas.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Ver projetos
            </a>
            <a className="button button-secondary" href="#contato">
              Entrar em contato
            </a>
          </div>
        </div>

        <div className="avatar-placeholder" aria-label="Espaço reservado para foto">
          <div className="avatar-head" />
          <div className="avatar-body" />
        </div>
      </div>
    </section>
  );
}

