import { describe, expect, it } from 'vitest';
import { createContactHandler } from './contact';

const validBody = {
  name: 'Visitante Exemplo',
  email: 'visitante@example.com',
  message: 'Gostaria de conversar sobre um projeto.',
  website: '',
};

function createRequest(overrides = {}) {
  return {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: validBody,
    ...overrides,
  };
}

function createResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: undefined,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

function createHandler(overrides = {}) {
  return createContactHandler({
    recipient: 'guilhermehdias2007@gmail.com',
    fromEmail: 'Portfolio <onboarding@resend.dev>',
    sendEmail: async () => ({ data: { id: 'email_123' }, error: null }),
    ...overrides,
  });
}

describe('contact endpoint', () => {
  it('rejects methods other than POST', async () => {
    const response = createResponse();

    await createHandler()(createRequest({ method: 'GET' }), response);

    expect(response.statusCode).toBe(405);
    expect(response.headers.Allow).toBe('POST');
    expect(response.body).toEqual({ error: 'Método não permitido.' });
  });

  it('rejects requests that are not JSON', async () => {
    const response = createResponse();

    await createHandler()(
      createRequest({ headers: { 'content-type': 'text/plain' } }),
      response,
    );

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({ error: 'Envie os dados em formato JSON.' });
  });

  it('rejects spam caught by the honeypot', async () => {
    const response = createResponse();

    await createHandler()(
      createRequest({ body: { ...validBody, website: 'https://spam.example' } }),
      response,
    );

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({ error: 'Não foi possível enviar a mensagem.' });
  });

  it('rejects invalid and oversized fields on the server', async () => {
    const response = createResponse();

    await createHandler()(
      createRequest({
        body: { name: 'A'.repeat(101), email: 'invalido', message: 'curta', website: '' },
      }),
      response,
    );

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({
      error: 'Revise os campos informados.',
      fields: {
        name: 'O nome deve ter no máximo 100 caracteres.',
        email: 'Informe um e-mail válido.',
        message: 'A mensagem deve ter pelo menos 10 caracteres.',
      },
    });
  });

  it('fails safely when server configuration is missing', async () => {
    let providerCalls = 0;
    const response = createResponse();
    const handler = createHandler({
      recipient: '',
      sendEmail: async () => {
        providerCalls += 1;
        return { data: { id: 'unexpected' }, error: null };
      },
    });

    await handler(createRequest(), response);

    expect(response.statusCode).toBe(500);
    expect(response.body).toEqual({ error: 'Serviço de contato indisponível.' });
    expect(providerCalls).toBe(0);
  });

  it('sends an escaped email to the configured recipient', async () => {
    let deliveredPayload;
    const response = createResponse();
    const handler = createHandler({
      sendEmail: async (payload) => {
        deliveredPayload = payload;
        return { data: { id: 'email_456' }, error: null };
      },
    });

    await handler(
      createRequest({
        body: {
          ...validBody,
          name: '<Visitante>',
          message: 'Olá <strong>equipe</strong>, tudo bem?',
        },
      }),
      response,
    );

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ ok: true });
    expect(deliveredPayload).toEqual({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['guilhermehdias2007@gmail.com'],
      replyTo: 'visitante@example.com',
      subject: 'Contato do portfólio — <Visitante>',
      text: 'Nome: <Visitante>\nE-mail: visitante@example.com\n\nMensagem:\nOlá <strong>equipe</strong>, tudo bem?',
      html: expect.stringContaining('&lt;strong&gt;equipe&lt;/strong&gt;'),
    });
    expect(deliveredPayload.html).toContain('<!doctype html>');
    expect(deliveredPayload.html).toContain('<table role="presentation"');
    expect(deliveredPayload.html).toContain('Novo contato recebido');
    expect(deliveredPayload.html).toContain('href="mailto:visitante@example.com"');
    expect(deliveredPayload.html).toContain('Responder a &lt;Visitante&gt;');
    expect(deliveredPayload.html).not.toContain('<strong>equipe</strong>');
  });

  it('returns a generic error when the provider rejects the email', async () => {
    const response = createResponse();
    const handler = createHandler({
      sendEmail: async () => ({ data: null, error: { message: 'provider detail' } }),
    });

    await handler(createRequest(), response);

    expect(response.statusCode).toBe(502);
    expect(response.body).toEqual({ error: 'Não foi possível enviar a mensagem agora.' });
  });
});
