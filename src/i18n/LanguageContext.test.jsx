// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { LanguageProvider, useLanguage } from './LanguageContext';

function LanguageConsumer() {
  const { language, setLanguage, content } = useLanguage();

  return (
    <>
      <span>Idioma: {language}</span>
      <span>{content.navigation.about}</span>
      <button type="button" onClick={() => setLanguage('en')}>English</button>
    </>
  );
}

describe('LanguageProvider', () => {
  afterEach(() => {
    cleanup();
    document.documentElement.lang = '';
  });

  it('starts in Portuguese and updates consumers and the document language', async () => {
    const user = userEvent.setup();
    render(<LanguageProvider><LanguageConsumer /></LanguageProvider>);

    expect(screen.getByText('Idioma: pt')).toBeInTheDocument();
    expect(screen.getByText('Sobre')).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'pt-BR');

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByText('Idioma: en')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'en');
  });

  it('does not persist English between provider mounts', async () => {
    const user = userEvent.setup();
    const firstRender = render(
      <LanguageProvider><LanguageConsumer /></LanguageProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'English' }));
    firstRender.unmount();

    render(<LanguageProvider><LanguageConsumer /></LanguageProvider>);

    expect(screen.getByText('Idioma: pt')).toBeInTheDocument();
  });
});
