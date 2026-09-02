// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Projects } from './Projects';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Projects', () => {
  it('renders SIAC Web as a professional product experience', () => {
    render(<LanguageProvider><Projects /></LanguageProvider>);

    const timeline = screen.getByRole('list', { name: 'Linha do tempo de projetos e experiências' });
    const items = within(timeline).getAllByRole('article');

    expect(items).toHaveLength(1);
    expect(within(items[0]).getByRole('heading', { name: 'SIAC Web' })).toBeInTheDocument();
    expect(within(items[0]).getByText(/Atuação como Product Owner/)).toBeInTheDocument();
    expect(within(items[0]).getByText('Levantamento e refinamento de requisitos')).toBeInTheDocument();
    expect(within(timeline).queryByRole('link')).not.toBeInTheDocument();
  });
});
