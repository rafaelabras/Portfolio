// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('integrates the five portfolio sections and keeps footer profiles unlinked', () => {
    render(<App />);

    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument();
    expect(document.querySelector('#inicio')).toBeInTheDocument();
    expect(document.querySelector('#sobre')).toBeInTheDocument();
    expect(document.querySelector('#projetos')).toBeInTheDocument();
    expect(document.querySelector('#experiencia')).toBeInTheDocument();
    expect(document.querySelector('#contato')).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('GitHub')).toBeInTheDocument();
    expect(within(footer).getByText('LinkedIn')).toBeInTheDocument();
    expect(within(footer).queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument();
    expect(within(footer).queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument();
  });
});
