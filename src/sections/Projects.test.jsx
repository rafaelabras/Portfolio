// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Projects } from './Projects';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Projects', () => {
  it('renders the projects timeline with repository links', () => {
    render(<LanguageProvider><Projects /></LanguageProvider>);

    const timeline = screen.getByRole('list', { name: 'Linha do tempo de projetos e experiências' });
    const items = within(timeline).getAllByRole('article');

    expect(items).toHaveLength(4);

    const autoQuotes = within(items[0]).getByRole('heading', { name: 'Auto_Quotes' });
    expect(autoQuotes).toBeInTheDocument();
    expect(within(items[0]).getByText(/geração automática de cotações/)).toBeInTheDocument();

    const autoQuotesRepository = within(items[0]).getByRole('link', { name: 'Repositório no GitHub' });
    expect(autoQuotesRepository).toHaveAttribute('href', 'https://github.com/caslulu/Auto_Quotes');
    expect(autoQuotesRepository).toHaveAttribute('target', '_blank');
    expect(autoQuotesRepository).toHaveAttribute('rel', 'noopener noreferrer');

    expect(within(items[1]).getByRole('heading', { name: 'Alimentação para Todos' })).toBeInTheDocument();
    expect(within(items[1]).queryByRole('link')).not.toBeInTheDocument();

    const efinance = within(items[3]).getByRole('link', { name: 'Repositório no GitHub' });
    expect(efinance).toHaveAttribute('href', 'https://github.com/caslulu/efinance');
  });
});