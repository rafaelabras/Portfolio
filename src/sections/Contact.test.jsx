// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { Contact } from './Contact';

afterEach(cleanup);

describe('Contact', () => {
  it('shows accessible errors and keeps generic social references unlinked', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }));

    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('E-mail')).toHaveAccessibleDescription('Informe seu e-mail.');
    expect(screen.getByLabelText('Mensagem')).toHaveAccessibleDescription('Escreva uma mensagem.');
    expect(screen.getByText('GitHub')).toBeInTheDocument();
    expect(screen.getByText('LinkedIn')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument();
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
    render(<Contact sendContact={sendContact} />);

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
    render(<Contact sendContact={sendContact} />);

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
});
