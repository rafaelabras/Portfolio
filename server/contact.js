const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(payload) {
  const errors = {};
  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  const message = typeof payload?.message === 'string' ? payload.message.trim() : '';

  if (!name) {
    errors.name = 'Informe seu nome.';
  } else if (name.length > 100) {
    errors.name = 'O nome deve ter no máximo 100 caracteres.';
  }

  if (!email) {
    errors.email = 'Informe seu e-mail.';
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Informe um e-mail válido.';
  }

  if (!message) {
    errors.message = 'Escreva uma mensagem.';
  } else if (message.length < 10) {
    errors.message = 'A mensagem deve ter pelo menos 10 caracteres.';
  } else if (message.length > 5000) {
    errors.message = 'A mensagem deve ter no máximo 5.000 caracteres.';
  }

  return errors;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function createEmailPayload(values, { recipient, fromEmail }) {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br>');

  return {
    from: fromEmail,
    to: [recipient],
    replyTo: email,
    subject: `Contato do portfólio — ${name}`,
    text: `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
    html: `<h1>Novo contato pelo portfólio</h1><p><strong>Nome:</strong> ${safeName}</p><p><strong>E-mail:</strong> ${safeEmail}</p><p><strong>Mensagem:</strong><br>${safeMessage}</p>`,
  };
}

function getContentType(request) {
  return request.headers?.['content-type'] ?? request.headers?.get?.('content-type') ?? '';
}

function readBody(request) {
  if (typeof request.body === 'string') {
    return JSON.parse(request.body);
  }

  return request.body;
}

export function createContactHandler({ sendEmail, recipient, fromEmail }) {
  return async function contactHandler(request, response) {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      return response.status(405).json({ error: 'Método não permitido.' });
    }

    if (!getContentType(request).includes('application/json')) {
      return response.status(400).json({ error: 'Envie os dados em formato JSON.' });
    }

    let body;
    try {
      body = readBody(request);
    } catch {
      return response.status(400).json({ error: 'Envie os dados em formato JSON.' });
    }

    if (typeof body?.website === 'string' && body.website.trim()) {
      return response.status(400).json({ error: 'Não foi possível enviar a mensagem.' });
    }

    const errors = validateContactPayload(body);
    if (Object.keys(errors).length > 0) {
      return response.status(400).json({
        error: 'Revise os campos informados.',
        fields: errors,
      });
    }

    if (!recipient || !fromEmail || typeof sendEmail !== 'function') {
      return response.status(500).json({ error: 'Serviço de contato indisponível.' });
    }

    try {
      const result = await sendEmail(
        createEmailPayload(body, { recipient, fromEmail }),
      );

      if (result?.error) {
        return response
          .status(502)
          .json({ error: 'Não foi possível enviar a mensagem agora.' });
      }

      return response.status(200).json({ ok: true });
    } catch {
      return response
        .status(502)
        .json({ error: 'Não foi possível enviar a mensagem agora.' });
    }
  };
}
