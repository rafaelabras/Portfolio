// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('About', () => {
  it('uses the global header control to translate all about content', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Sobre mim' })).toBeInTheDocument();
    expect(screen.getByText(/automação de processos e inteligência artificial/)).toBeInTheDocument();
    expect(screen.getByText(/Engenharia de Software — PUC Minas \(Fev\/2025 — atual\)/)).toBeInTheDocument();
    expect(screen.getByText(/CS50.*Harvard/)).toBeInTheDocument();
    expect(screen.getByText(/Português \(nativo\) • Inglês \(avançado\)/)).toBeInTheDocument();
    expect(within(document.querySelector('#sobre')).queryByRole('button', { name: 'English' })).not.toBeInTheDocument();

    const englishButton = screen.getByRole('button', { name: 'English' });
    await user.click(englishButton);

    expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
    expect(screen.getByText('Software Engineering — PUC Minas (Feb/2025 — present)')).toBeInTheDocument();
    expect(screen.getByText(/CS50.*Harvard/)).toBeInTheDocument();
    expect(screen.getByText('Current education')).toBeInTheDocument();
    expect(englishButton).toHaveAttribute('aria-pressed', 'true');
  });
});