// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Experience } from './Experience';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Experience', () => {
  it('renders every structured experience with its organization and skills', () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);

    const timeline = screen.getByRole('list', { name: 'Linha do tempo de experiências' });
    const entries = within(timeline).getAllByRole('article');

    expect(entries).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Desenvolvedor de Software / Automação' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Desenvolvedor Python — Freelance' })).toBeInTheDocument();
    expect(screen.getByText('Automação e IA — Projetos próprios')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Competências de Desenvolvedor de Software / Automação' })).toBeInTheDocument();
    expect(screen.getByText('RAG')).toBeInTheDocument();
    expect(screen.getByText('Playwright')).toBeInTheDocument();
  });
});