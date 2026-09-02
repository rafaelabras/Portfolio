// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Projects } from './Projects';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Projects', () => {
  it('renders the donation platform project with repository link', () => {
    render(<LanguageProvider><Projects /></LanguageProvider>);

    const timeline = screen.getByRole('list', { name: 'Linha do tempo de projetos e experiências' });
    const items = within(timeline).getAllByRole('article');

    expect(items).toHaveLength(1);
    expect(within(items[0]).getByRole('heading', { name: 'Alimentação para Todos' })).toBeInTheDocument();
    expect(within(items[0]).getByText(/Liderança de uma equipe de 7 desenvolvedores/)).toBeInTheDocument();
    expect(within(items[0]).getByText('Integração de APIs')).toBeInTheDocument();

    const repository = within(items[0]).getByRole('link', { name: 'Repositório no GitHub' });
    expect(repository).toHaveAttribute('href', 'https://github.com/lucasduarte/alimentacao-para-todos');
    expect(repository).toHaveAttribute('target', '_blank');
    expect(repository).toHaveAttribute('rel', 'noopener noreferrer');
  });
});