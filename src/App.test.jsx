// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

describe('App', () => {
  it('integrates the five portfolio sections and links the footer profiles', () => {
    render(<App />);

    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument();
    expect(document.querySelector('#inicio')).toBeInTheDocument();
    expect(document.querySelector('#sobre')).toBeInTheDocument();
    expect(document.querySelector('#projetos')).toBeInTheDocument();
    expect(document.querySelector('#experiencia')).toBeInTheDocument();
    expect(document.querySelector('#contato')).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    const github = within(footer).getByRole('link', { name: 'GitHub' });
    expect(github).toHaveAttribute('href', 'https://github.com/rafaelabras');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');

    const linkedin = within(footer).getByRole('link', { name: 'LinkedIn' });
    expect(linkedin).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/rafaelabras',
    );
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('translates hero, projects and experiences from the header control', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByRole('heading', { name: 'Rafael Abras' })).toBeInTheDocument();
    expect(screen.getByText('Software Engineering Student')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'TeachUP' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Projects timeline' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Software Engineering Trainee' })).toBeInTheDocument();
    expect(screen.getByText('Mais Dados Digital — Contagem, MG (Hybrid)')).toBeInTheDocument();
  });

  it('translates accessibility, contact and footer content across the page', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByRole('link', { name: 'Skip to content' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send message' })).toBeInTheDocument();
    expect(screen.getByText('© 2026 Rafael Abras. Academic project.')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toHaveAccessibleName('Portfolio footer');
  });
});
