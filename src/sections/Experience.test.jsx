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
    expect(screen.getByRole('heading', { name: 'Analista de Negócios / Product Owner' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Estágio em Análise de Dados' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Aprendiz' })).toBeInTheDocument();
    expect(screen.getAllByText('Supermix')).toHaveLength(3);
    expect(screen.getByRole('list', { name: 'Competências de Analista de Negócios / Product Owner' })).toBeInTheDocument();
    expect(screen.getByText('Power BI')).toBeInTheDocument();
  });
});
