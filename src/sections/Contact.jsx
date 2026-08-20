import { SectionTitle } from '../components/SectionTitle';

export function Contact() {
  return (
    <section id="contato" className="section-block section-muted">
      <div className="container">
        <SectionTitle subtitle="Canal inicial para contato profissional.">Contato</SectionTitle>

        <div className="contact-grid">
          <div className="contact-copy">
            <p>
              Tem uma proposta ou projeto em mente? Entre em contato pelo formulário ou pelo
              e-mail abaixo.
            </p>
            <a href="mailto:seuemail@email.com">seuemail@email.com</a>
          </div>

          <form className="contact-form">
            <label htmlFor="name">Nome</label>
            <input id="name" name="name" placeholder="Seu nome" />

            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" placeholder="seu@email.com" />

            <label htmlFor="message">Mensagem</label>
            <textarea id="message" name="message" rows="4" placeholder="Como posso ajudar?" />

            <button className="button button-primary" type="button">
              Enviar mensagem
            </button>
            <small>Formulário visual — integração será feita em uma etapa futura.</small>
          </form>
        </div>
      </div>
    </section>
  );
}

