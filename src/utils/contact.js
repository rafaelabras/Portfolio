import emailjs from '@emailjs/browser';
import { emailJsConfig } from '../config/emailjs';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validationMessages = {
  pt: {
    nameRequired: 'Informe seu nome.',
    nameTooLong: 'O nome deve ter no máximo 100 caracteres.',
    emailRequired: 'Informe seu e-mail.',
    emailInvalid: 'Informe um e-mail válido.',
    messageRequired: 'Escreva uma mensagem.',
    messageTooShort: 'A mensagem deve ter pelo menos 10 caracteres.',
    messageTooLong: 'A mensagem deve ter no máximo 5.000 caracteres.',
  },
  en: {
    nameRequired: 'Enter your name.',
    nameTooLong: 'The name must be at most 100 characters.',
    emailRequired: 'Enter your email.',
    emailInvalid: 'Enter a valid email.',
    messageRequired: 'Write a message.',
    messageTooShort: 'The message must be at least 10 characters.',
    messageTooLong: 'The message must be at most 5,000 characters.',
  },
};

export function validateContact(values, language = 'pt') {
  const messages = validationMessages[language] ?? validationMessages.pt;
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = messages.nameRequired;
  } else if (name.length > 100) {
    errors.name = messages.nameTooLong;
  }

  if (!email) {
    errors.email = messages.emailRequired;
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (!message) {
    errors.message = messages.messageRequired;
  } else if (message.length < 10) {
    errors.message = messages.messageTooShort;
  } else if (message.length > 5000) {
    errors.message = messages.messageTooLong;
  }

  return errors;
}

export async function submitContact(values, emailJsClient = emailjs) {
  if (values.website?.trim()) {
    throw new Error('Não foi possível enviar a mensagem agora.');
  }

  try {
    await emailJsClient.send(
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      {
        to_name: emailJsConfig.recipientName,
        from_name: values.name.trim(),
        from_email: values.email.trim(),
        message: values.message.trim(),
      },
      { publicKey: emailJsConfig.publicKey },
    );

    return { ok: true };
  } catch {
    throw new Error('Não foi possível enviar a mensagem agora.');
  }
}
