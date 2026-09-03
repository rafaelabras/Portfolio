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
    expect(screen.getByRole('heading', { name: 'Trainee em Engenharia de Software' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bacharelado em Engenharia de Software' })).toBeInTheDocument();
    expect(screen.getByText('Mais Dados Digital — Contagem, MG (Híbrido)')).toBeInTheDocument();
    expect(screen.getByText('PUC Minas — Belo Horizonte, MG')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Competências de Trainee em Engenharia de Software' })).toBeInTheDocument();
    expect(screen.getByText('APIs REST')).toBeInTheDocument();
  });
});
