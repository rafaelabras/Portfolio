// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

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

  it('translates hero, projects and experiences from the header control', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByRole('heading', { name: '[Professional name]' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Productivity dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Project timeline' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Front-End Developer' })).toBeInTheDocument();
    expect(screen.getByText('Example Company')).toBeInTheDocument();
  });

  it('translates accessibility, contact and footer content across the page', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByRole('link', { name: 'Skip to content' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send message' })).toBeInTheDocument();
    expect(screen.getByText('© 2026 Portfolio template. Demonstration content.')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toHaveAccessibleName('Portfolio footer');
  });
});
