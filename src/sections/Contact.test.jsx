// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { Contact } from './Contact';
import { LanguageToggle } from '../components/LanguageToggle';
import { LanguageProvider } from '../i18n/LanguageContext';

afterEach(cleanup);

describe('Contact', () => {
  function renderContact(props = {}) {
    return render(
      <LanguageProvider>
        <LanguageToggle />
        <Contact {...props} />
      </LanguageProvider>,
    );
  }

  it('shows accessible errors for an invalid submission', async () => {
    const user = userEvent.setup();
    renderContact();

    await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }));

    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('E-mail')).toHaveAccessibleDescription('Informe seu e-mail.');
    expect(screen.getByLabelText('Mensagem')).toHaveAccessibleDescription('Escreva uma mensagem.');
  });

  it('provides the real email and professional profile links', () => {
    renderContact();

    expect(screen.getByRole('link', { name: 'lucasbatistasuarte@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:lucasbatistasuarte@gmail.com',
    );

    const whatsapp = screen.getByRole('link', { name: '+55 (31) 98267-8631' });
    expect(whatsapp).toHaveAttribute('href', 'https://wa.me/5531982678631');
    expect(whatsapp).toHaveAttribute('target', '_blank');
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer');

    const github = screen.getByRole('link', { name: 'GitHub' });
    expect(github).toHaveAttribute('href', 'https://github.com/lucasduarte');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');

    const linkedin = screen.getByRole('link', { name: 'LinkedIn' });
    expect(linkedin).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/lucas-duarte',
    );
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows progress, sends to the endpoint and clears the form after success', async () => {
    const user = userEvent.setup();
    let submittedValues;
    let resolveDelivery;
    const sendContact = (values) => {
      submittedValues = values;
      return new Promise((resolve) => {
        resolveDelivery = resolve;
      });
    };
    renderContact({ sendContact });

    await user.type(screen.getByLabelText('Nome'), 'Pessoa Exemplo');
    await user.type(screen.getByLabelText('E-mail'), 'pessoa@exemplo.com');
    await user.type(screen.getByLabelText('Mensagem'), 'Olá, gostaria de conversar.');
    await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }));

    expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled();
    expect(submittedValues).toEqual({
      name: 'Pessoa Exemplo',
      email: 'pessoa@exemplo.com',
      message: 'Olá, gostaria de conversar.',
      website: '',
    });

    await act(async () => resolveDelivery({ ok: true }));

    expect(screen.getByRole('status')).toHaveTextContent('Mensagem enviada com sucesso.');
    expect(screen.getByLabelText('Nome')).toHaveValue('');
    expect(screen.getByLabelText('E-mail')).toHaveValue('');
    expect(screen.getByLabelText('Mensagem')).toHaveValue('');
  });

  it('keeps the form values and reports a delivery failure', async () => {
    const user = userEvent.setup();
    const sendContact = async () => {
      throw new Error('Não foi possível enviar a mensagem agora.');
    };
    renderContact({ sendContact });

    await user.type(screen.getByLabelText('Nome'), 'Pessoa Exemplo');
    await user.type(screen.getByLabelText('E-mail'), 'pessoa@exemplo.com');
    await user.type(screen.getByLabelText('Mensagem'), 'Mensagem que deve ser preservada.');
    await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível enviar a mensagem agora.',
    );
    expect(screen.getByLabelText('Nome')).toHaveValue('Pessoa Exemplo');
    expect(screen.getByLabelText('Mensagem')).toHaveValue('Mensagem que deve ser preservada.');
  });

  it('translates validation and keeps typed values when the language changes', async () => {
    const user = userEvent.setup();
    renderContact();

    await user.type(screen.getByLabelText('Nome'), 'Example Person');
    await user.click(screen.getByRole('button', { name: 'English' }));
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(screen.getByLabelText('Name')).toHaveValue('Example Person');
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Enter your email.');
    expect(screen.getByLabelText('Message')).toHaveAccessibleDescription('Write a message.');
  });

  it('shows the successful delivery state in English', async () => {
    const user = userEvent.setup();
    renderContact({ sendContact: async () => ({ ok: true }) });

    await user.click(screen.getByRole('button', { name: 'English' }));
    await user.type(screen.getByLabelText('Name'), 'Example Person');
    await user.type(screen.getByLabelText('Email'), 'person@example.com');
    await user.type(screen.getByLabelText('Message'), 'I would like to discuss a project.');
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByRole('status')).toHaveTextContent('Message sent successfully.');
  });
});
