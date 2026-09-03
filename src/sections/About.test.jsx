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
    expect(screen.getByText(/Engenharia de Software na PUC Minas, com experiência em desenvolvimento backend/)).toBeInTheDocument();
    expect(screen.getByText('Backend, APIs e soluções com IA')).toBeInTheDocument();
    expect(screen.getByText('Belo Horizonte, MG, Brasil')).toBeInTheDocument();
    expect(within(document.querySelector('#sobre')).queryByRole('button', { name: 'English' })).not.toBeInTheDocument();

    const englishButton = screen.getByRole('button', { name: 'English' });
    await user.click(englishButton);

    expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
    expect(screen.getByText('Software Engineering — PUC Minas')).toBeInTheDocument();
    expect(screen.getByText('Backend, APIs, and AI solutions')).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
    expect(englishButton).toHaveAttribute('aria-pressed', 'true');
  });
});
