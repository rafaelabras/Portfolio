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

function createEmailHtml({ safeName, safeEmail, safeMessage }) {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Novo contato recebido</title>
  </head>
  <body style="margin:0;padding:0;background:#f1f5f9;color:#172033;font-family:Arial,Helvetica,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Nova mensagem enviada pelo formulário do portfólio.</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background:#f1f5f9;">
      <tr>
        <td align="center" style="padding:40px 16px;">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #dbe3ec;border-radius:14px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;background:#0f766e;color:#ffffff;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Portfólio</p>
                <h1 style="margin:0;font-size:26px;line-height:1.25;">Novo contato recebido</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 24px;color:#64748b;font-size:15px;line-height:1.6;">Uma nova mensagem foi enviada pelo formulário do seu portfólio.</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin-bottom:24px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
                  <tr>
                    <td style="padding:18px 20px;">
                      <p style="margin:0 0 6px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Nome</p>
                      <p style="margin:0 0 18px;font-size:16px;font-weight:700;">${safeName}</p>
                      <p style="margin:0 0 6px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">E-mail</p>
                      <p style="margin:0;font-size:16px;"><a href="mailto:${safeEmail}" style="color:#0f766e;text-decoration:none;">${safeEmail}</a></p>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 8px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Mensagem</p>
                <div style="margin:0 0 28px;padding:20px;border-left:4px solid #0f766e;background:#f8fafc;color:#334155;font-size:16px;line-height:1.7;">${safeMessage}</div>
                <a href="mailto:${safeEmail}" style="display:inline-block;padding:13px 20px;border-radius:8px;background:#0f766e;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">Responder a ${safeName}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;border-top:1px solid #e2e8f0;color:#64748b;font-size:12px;line-height:1.5;">Mensagem automática gerada pelo formulário do portfólio.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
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
    html: createEmailHtml({ safeName, safeEmail, safeMessage }),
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
