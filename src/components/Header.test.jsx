// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  afterEach(cleanup);

  it('places language and theme controls in a separate header utility group', () => {
    render(<App />);

    const header = screen.getByRole('banner');
    const utilities = header.querySelector('.header-utilities');

    expect(utilities).not.toBeNull();
    expect(within(utilities).getByRole('button', { name: 'English' })).toBeInTheDocument();
    expect(within(utilities).getByRole('button', { name: 'Ativar modo escuro' })).toBeInTheDocument();
    expect(within(document.querySelector('#sobre')).queryByRole('button', { name: 'English' })).not.toBeInTheDocument();
  });

  it('translates navigation and utility labels from the global control', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enable dark mode' })).toBeInTheDocument();
  });
});
