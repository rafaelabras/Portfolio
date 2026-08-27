import { describe, expect, it } from 'vitest';
import * as contact from './contact';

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
  it('posts the contact data as JSON to the server endpoint', async () => {
    expect(typeof contact.submitContact).toBe('function');
    let request;
    const fetchImplementation = async (url, options) => {
      request = { url, options };
      return { ok: true, json: async () => ({ ok: true }) };
    };
    const values = {
      name: 'Pessoa Exemplo',
      email: 'pessoa@exemplo.com',
      message: 'Olá, gostaria de conversar.',
      website: '',
    };

    await contact.submitContact(values, fetchImplementation);

    expect(request).toEqual({
      url: '/api/contact',
      options: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      },
    });
  });

  it('throws the safe server message when delivery fails', async () => {
    expect(typeof contact.submitContact).toBe('function');
    const fetchImplementation = async () => ({
      ok: false,
      json: async () => ({ error: 'Não foi possível enviar a mensagem agora.' }),
    });

    await expect(
      contact.submitContact(
        {
          name: 'Pessoa Exemplo',
          email: 'pessoa@exemplo.com',
          message: 'Olá, gostaria de conversar.',
          website: '',
        },
        fetchImplementation,
      ),
    ).rejects.toThrow('Não foi possível enviar a mensagem agora.');
  });
});
