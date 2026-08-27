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

    expect(entries).toHaveLength(3);
    expect(screen.getByRole('heading', { name: 'Desenvolvedor Front-End' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Projeto de extensão' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Monitor de programação' })).toBeInTheDocument();
    expect(screen.getByText('Empresa Exemplo')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Competências de Desenvolvedor Front-End' })).toBeInTheDocument();
  });
});
