const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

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

export async function submitContact(values, fetchImplementation = fetch) {
  let response;

  try {
    response = await fetchImplementation('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
  } catch {
    throw new Error('Não foi possível enviar a mensagem agora.');
  }

  let result = {};
  try {
    result = await response.json();
  } catch {
    result = {};
  }

  if (!response.ok) {
    throw new Error(result.error || 'Não foi possível enviar a mensagem agora.');
  }

  return result;
}
