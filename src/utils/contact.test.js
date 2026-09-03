import { describe, expect, it } from 'vitest';
import * as contact from './contact';
import { emailJsConfig } from '../config/emailjs';

describe('validateContact', () => {
  it('rejects every required field when the form is empty', () => {
    expect(contact.validateContact({ name: '', email: '', message: '' })).toEqual({
      name: 'Informe seu nome.',
      email: 'Informe seu e-mail.',
      message: 'Escreva uma mensagem.',
    });
  });

  it('rejects malformed email addresses and messages shorter than ten characters', () => {
    expect(
      contact.validateContact({ name: 'Pessoa Exemplo', email: 'email-invalido', message: 'Olá' }),
    ).toEqual({
      email: 'Informe um e-mail válido.',
      message: 'A mensagem deve ter pelo menos 10 caracteres.',
    });
  });

  it('rejects values that exceed the server limits', () => {
    expect(
      contact.validateContact({
        name: 'A'.repeat(101),
        email: `${'a'.repeat(243)}@example.com`,
        message: 'M'.repeat(5001),
      }),
    ).toEqual({
      name: 'O nome deve ter no máximo 100 caracteres.',
      email: 'Informe um e-mail válido.',
      message: 'A mensagem deve ter no máximo 5.000 caracteres.',
    });
  });

  it('returns validation guidance in English when requested', () => {
    expect(
      contact.validateContact({ name: '', email: 'invalid', message: 'short' }, 'en'),
    ).toEqual({
      name: 'Enter your name.',
      email: 'Enter a valid email.',
      message: 'The message must be at least 10 characters.',
    });
  });
});

describe('submitContact', () => {
  it('maps the contact data to the configured EmailJS template', async () => {
    expect(typeof contact.submitContact).toBe('function');
    let request;
    const emailJsClient = {
      send: async (...arguments_) => {
        request = arguments_;
      },
    };
    const values = {
      name: 'Pessoa Exemplo',
      email: 'pessoa@exemplo.com',
      message: 'Olá, gostaria de conversar.',
      website: '',
    };

    await expect(contact.submitContact(values, emailJsClient)).resolves.toEqual({ ok: true });

    expect(request).toEqual([
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      {
        to_name: 'Rafael Abras Lessa Freitas',
        from_name: 'Pessoa Exemplo',
        from_email: 'pessoa@exemplo.com',
        message: 'Olá, gostaria de conversar.',
      },
      { publicKey: emailJsConfig.publicKey },
    ]);
  });

  it('throws a safe message when EmailJS delivery fails', async () => {
    expect(typeof contact.submitContact).toBe('function');
    const emailJsClient = { send: async () => { throw new Error('provider detail'); } };

    await expect(
      contact.submitContact(
        {
          name: 'Pessoa Exemplo',
          email: 'pessoa@exemplo.com',
          message: 'Olá, gostaria de conversar.',
          website: '',
        },
        emailJsClient,
      ),
    ).rejects.toThrow('Não foi possível enviar a mensagem agora.');
  });

  it('does not send honeypot submissions to EmailJS', async () => {
    let called = false;
    const emailJsClient = { send: async () => { called = true; } };

    await expect(contact.submitContact({
      name: 'Pessoa Exemplo',
      email: 'pessoa@exemplo.com',
      message: 'Olá, gostaria de conversar.',
      website: 'https://spam.example',
    }, emailJsClient)).rejects.toThrow('Não foi possível enviar a mensagem agora.');

    expect(called).toBe(false);
  });
});
