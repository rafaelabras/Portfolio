// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Projects } from './Projects';
import { LanguageProvider } from '../i18n/LanguageContext';

describe('Projects', () => {
  it('renders every mocked project as an unlinked timeline item', () => {
    render(<LanguageProvider><Projects /></LanguageProvider>);

    const timeline = screen.getByRole('list', { name: 'Linha do tempo de projetos' });
    const items = within(timeline).getAllByRole('article');

    expect(items).toHaveLength(3);
    expect(within(items[0]).getByRole('heading', { name: 'Painel de produtividade' })).toBeInTheDocument();
    expect(within(items[1]).getByRole('heading', { name: 'Catálogo de cursos' })).toBeInTheDocument();
    expect(within(items[2]).getByRole('heading', { name: 'Portal acadêmico' })).toBeInTheDocument();
    expect(within(timeline).queryByRole('link')).not.toBeInTheDocument();
  });
});
