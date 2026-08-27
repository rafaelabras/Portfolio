// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { About } from './About';

describe('About', () => {
  it('alternates all about content between Portuguese and English', async () => {
    const user = userEvent.setup();
    render(<About />);

    expect(screen.getByRole('heading', { name: 'Sobre mim' })).toBeInTheDocument();
    expect(screen.getByText(/Sou estudante de Engenharia de Software/)).toBeInTheDocument();

    const englishButton = screen.getByRole('button', { name: 'English' });
    await user.click(englishButton);

    expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
    expect(screen.getByText(/I am a Software Engineering student/)).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
    expect(englishButton).toHaveAttribute('aria-pressed', 'true');
  });
});
