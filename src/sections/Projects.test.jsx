// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Projects } from './Projects';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Projects', () => {
  it('renders TeachUP with its technologies', () => {
    render(<LanguageProvider><Projects /></LanguageProvider>);

    const timeline = screen.getByRole('list', { name: 'Linha do tempo de projetos' });
    const items = within(timeline).getAllByRole('article');

    expect(items).toHaveLength(1);
    expect(within(items[0]).getByRole('heading', { name: 'TeachUP' })).toBeInTheDocument();
    expect(within(items[0]).getByText(/Plataforma SaaS educacional com IA/)).toBeInTheDocument();
    expect(within(items[0]).getByText('PostgreSQL')).toBeInTheDocument();
    expect(within(timeline).queryByRole('link')).not.toBeInTheDocument();
  });
});
