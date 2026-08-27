# Global Language and Header UX Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Traduzir toda a página entre português e inglês por um controle global no Header, preservando as dimensões anteriores dos elementos de conteúdo e mantendo o tema no grupo utilitário à direita.

**Architecture:** Um contexto React mantém `pt` como idioma inicial e fornece o catálogo atual a todos os componentes. Textos gerais ficam em `src/i18n/translations.js`; projetos e experiências continuam em seus módulos de dados com variantes por idioma. O Header recebe uma área utilitária isolada para idioma e tema, enquanto as regras geométricas das demais seções permanecem inalteradas.

**Tech Stack:** React 19, JavaScript/JSX, CSS, Vitest, Testing Library e jsdom.

**Spec:** `docs/superpowers/specs/2026-08-27-global-language-and-header-ux-design.md`

## Global Constraints

- A página sempre inicia em português (`pt-BR`) a cada carregamento.
- A seleção de idioma não deve ser persistida.
- A escolha de tema continua persistida em `localStorage`.
- Nenhum tamanho, espaçamento, grid ou breakpoint das seções de conteúdo deve ser alterado.
- GitHub, LinkedIn e nomes de tecnologias permanecem sem tradução quando forem nomes próprios.
- O trabalho permanece na branch `contact-email-resend`, sem Pull Request.

---

### Task 1: Contexto global e catálogo de traduções

**Files:**
- Create: `src/i18n/translations.js`
- Create: `src/i18n/LanguageContext.jsx`
- Create: `src/i18n/LanguageContext.test.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `LanguageProvider({ children })` e `useLanguage()`.
- Produces: `useLanguage()` retorna `{ language, setLanguage, content }`.
- Produces: `translations.pt` e `translations.en` com textos de Header, Hero, About, Projects, Experience, Contact e Footer.

- [ ] **Step 1: Escrever o teste falhando do idioma inicial e da troca global**

```jsx
function Consumer() {
  const { language, setLanguage, content } = useLanguage();
  return (
    <>
      <span>{language}</span>
      <span>{content.navigation.about}</span>
      <button onClick={() => setLanguage('en')}>switch</button>
    </>
  );
}

expect(screen.getByText('pt')).toBeInTheDocument();
expect(screen.getByText('Sobre')).toBeInTheDocument();
await user.click(screen.getByRole('button', { name: 'switch' }));
expect(screen.getByText('About')).toBeInTheDocument();
expect(document.documentElement).toHaveAttribute('lang', 'en');
```

- [ ] **Step 2: Executar o teste e confirmar RED**

Run: `npm test -- src/i18n/LanguageContext.test.jsx`

Expected: FAIL porque `LanguageContext.jsx` ainda não existe.

- [ ] **Step 3: Implementar o contexto e catálogo mínimo**

```jsx
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('pt');
  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage, content: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}
```

- [ ] **Step 4: Envolver a aplicação no provider e confirmar GREEN**

Run: `npm test -- src/i18n/LanguageContext.test.jsx`

Expected: PASS.

### Task 2: Header com idioma global e grupo utilitário

**Files:**
- Create: `src/components/LanguageToggle.jsx`
- Create: `src/components/Header.test.jsx`
- Modify: `src/components/Header.jsx`
- Modify: `src/components/ThemeToggle.jsx`
- Modify: `src/sections/About.jsx`
- Modify: `src/sections/About.test.jsx`

**Interfaces:**
- Consumes: `useLanguage()` da Task 1.
- Produces: `LanguageToggle` com botões PT/EN, `aria-pressed` e labels traduzidos.
- Produces: `.header-utilities` contendo `LanguageToggle` e `ThemeToggle`.

- [ ] **Step 1: Escrever testes falhando para os controles globais**

```jsx
render(<App />);
expect(within(screen.getByRole('banner')).getByRole('button', { name: 'English' })).toBeInTheDocument();
expect(within(document.querySelector('#sobre')).queryByRole('button', { name: 'English' })).not.toBeInTheDocument();
await user.click(screen.getByRole('button', { name: 'English' }));
expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
```

- [ ] **Step 2: Executar e confirmar RED**

Run: `npm test -- src/components/Header.test.jsx src/sections/About.test.jsx`

Expected: FAIL porque o seletor ainda está em About e o Header não usa o contexto.

- [ ] **Step 3: Implementar `LanguageToggle` e reorganizar o Header**

```jsx
<div className="header-utilities">
  <LanguageToggle />
  <ThemeToggle />
</div>
```

O Header deve consumir `content.navigation`, e About deve remover estado, catálogo e seletor locais, passando a consumir `content.about`.

- [ ] **Step 4: Traduzir labels do botão de tema e confirmar GREEN**

Run: `npm test -- src/components/Header.test.jsx src/components/ThemeToggle.test.jsx src/sections/About.test.jsx`

Expected: PASS.

### Task 3: Tradução de Hero, projetos e experiências

**Files:**
- Modify: `src/sections/Hero.jsx`
- Modify: `src/sections/Projects.jsx`
- Modify: `src/sections/Experience.jsx`
- Modify: `src/data/projects.js`
- Modify: `src/data/experiences.js`
- Modify: `src/sections/Projects.test.jsx`
- Modify: `src/sections/Experience.test.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `useLanguage()` e `content.hero`, `content.projects`, `content.experience`.
- Produces: `projectsByLanguage.pt|en` e `experiencesByLanguage.pt|en`.

- [ ] **Step 1: Escrever teste falhando da tradução completa das seções**

```jsx
await user.click(screen.getByRole('button', { name: 'English' }));
expect(screen.getByRole('heading', { name: '[Professional name]' })).toBeInTheDocument();
expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
expect(screen.getByRole('heading', { name: 'Productivity dashboard' })).toBeInTheDocument();
expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
expect(screen.getByRole('heading', { name: 'Front-End Developer' })).toBeInTheDocument();
```

- [ ] **Step 2: Executar e confirmar RED**

Run: `npm test -- src/App.test.jsx src/sections/Projects.test.jsx src/sections/Experience.test.jsx`

Expected: FAIL porque essas seções ainda usam texto português estático.

- [ ] **Step 3: Adicionar dados bilíngues e consumir o idioma atual**

```js
export const projectsByLanguage = {
  pt: [
    { id: 1, period: '2026', title: 'Painel de produtividade', description: 'Interface demonstrativa para organizar tarefas, acompanhar metas e visualizar indicadores.', technologies: ['React', 'CSS', 'Vite'] },
    { id: 2, period: '2025', title: 'Catálogo de cursos', description: 'Protótipo responsivo para explorar conteúdos educacionais por categoria e nível.', technologies: ['JavaScript', 'API REST', 'Git'] },
    { id: 3, period: '2024', title: 'Portal acadêmico', description: 'Projeto de estudo focado em estrutura semântica, componentes reutilizáveis e acessibilidade.', technologies: ['HTML', 'CSS', 'Acessibilidade'] },
  ],
  en: [
    { id: 1, period: '2026', title: 'Productivity dashboard', description: 'Demonstration interface for organizing tasks, tracking goals, and viewing indicators.', technologies: ['React', 'CSS', 'Vite'] },
    { id: 2, period: '2025', title: 'Course catalog', description: 'Responsive prototype for exploring educational content by category and level.', technologies: ['JavaScript', 'REST API', 'Git'] },
    { id: 3, period: '2024', title: 'Academic portal', description: 'Study project focused on semantic structure, reusable components, and accessibility.', technologies: ['HTML', 'CSS', 'Accessibility'] },
  ],
};
```

```js
export const experiencesByLanguage = {
  pt: [
    { id: 1, period: '2025 — Atual', role: 'Desenvolvedor Front-End', organization: 'Empresa Exemplo', description: 'Atuação fictícia na construção de interfaces responsivas e componentes reutilizáveis.', skills: ['React', 'JavaScript', 'CSS'] },
    { id: 2, period: '2024 — 2025', role: 'Projeto de extensão', organization: 'Instituição Exemplo', description: 'Participação mockada em uma iniciativa acadêmica voltada a soluções digitais para a comunidade.', skills: ['Pesquisa', 'Prototipação', 'Trabalho em equipe'] },
    { id: 3, period: '2023 — 2024', role: 'Monitor de programação', organization: 'Universidade Exemplo', description: 'Apoio fictício a estudantes em fundamentos de lógica, algoritmos e desenvolvimento web.', skills: ['Lógica', 'Comunicação', 'Git'] },
  ],
  en: [
    { id: 1, period: '2025 — Present', role: 'Front-End Developer', organization: 'Example Company', description: 'Fictional work building responsive interfaces and reusable components.', skills: ['React', 'JavaScript', 'CSS'] },
    { id: 2, period: '2024 — 2025', role: 'Extension project', organization: 'Example Institution', description: 'Mock participation in an academic initiative focused on digital solutions for the community.', skills: ['Research', 'Prototyping', 'Teamwork'] },
    { id: 3, period: '2023 — 2024', role: 'Programming tutor', organization: 'Example University', description: 'Fictional support for students learning logic, algorithms, and web development.', skills: ['Logic', 'Communication', 'Git'] },
  ],
};
```

As seções devem selecionar os arrays com `projectsByLanguage[language]` e `experiencesByLanguage[language]`.

- [ ] **Step 4: Executar os testes e confirmar GREEN**

Run: `npm test -- src/App.test.jsx src/sections/Projects.test.jsx src/sections/Experience.test.jsx`

Expected: PASS.

### Task 4: Contato e rodapé totalmente localizados

**Files:**
- Modify: `src/sections/Contact.jsx`
- Modify: `src/sections/Contact.test.jsx`
- Modify: `src/utils/contact.js`
- Modify: `src/utils/contact.test.js`
- Modify: `src/components/Footer.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `content.contact`, `content.footer` e `language`.
- Changes: `validateContact(values, language = 'pt')` retorna mensagens no idioma solicitado.
- Maintains: `submitContact(values, fetchImplementation)` e contrato HTTP existentes.

- [ ] **Step 1: Escrever testes falhando para formulário e rodapé em inglês**

```jsx
await user.click(screen.getByRole('button', { name: 'English' }));
expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
await user.click(screen.getByRole('button', { name: 'Send message' }));
expect(screen.getByText('Enter your name.')).toBeInTheDocument();
expect(screen.getByText('© 2026 Portfolio template. Demonstration content.')).toBeInTheDocument();
```

- [ ] **Step 2: Executar e confirmar RED**

Run: `npm test -- src/sections/Contact.test.jsx src/utils/contact.test.js src/App.test.jsx`

Expected: FAIL porque formulário, validações e rodapé ainda estão em português.

- [ ] **Step 3: Implementar mensagens bilíngues sem perder o formulário ao alternar**

```js
const validationMessages = {
  pt: {
    nameRequired: 'Informe seu nome.',
    nameTooLong: 'O nome deve ter no máximo 100 caracteres.',
    emailRequired: 'Informe seu e-mail.',
    emailInvalid: 'Informe um e-mail válido.',
    messageRequired: 'Escreva uma mensagem.',
    messageTooShort: 'A mensagem deve ter pelo menos 10 caracteres.',
    messageTooLong: 'A mensagem deve ter no máximo 5.000 caracteres.',
  },
  en: {
    nameRequired: 'Enter your name.',
    nameTooLong: 'The name must be at most 100 characters.',
    emailRequired: 'Enter your email.',
    emailInvalid: 'Enter a valid email.',
    messageRequired: 'Write a message.',
    messageTooShort: 'The message must be at least 10 characters.',
    messageTooLong: 'The message must be at most 5,000 characters.',
  },
};

export function validateContact(values, language = 'pt') {
  const messages = validationMessages[language] ?? validationMessages.pt;
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  if (!name) errors.name = messages.nameRequired;
  else if (name.length > 100) errors.name = messages.nameTooLong;
  if (!email) errors.email = messages.emailRequired;
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = messages.emailInvalid;
  if (!message) errors.message = messages.messageRequired;
  else if (message.length < 10) errors.message = messages.messageTooShort;
  else if (message.length > 5000) errors.message = messages.messageTooLong;
  return errors;
}
```

Contact deve guardar apenas os valores e estados; a mensagem exibida deve ser derivada de `content.contact` para mudar de idioma sem limpar os campos.

- [ ] **Step 4: Executar os testes e confirmar GREEN**

Run: `npm test -- src/sections/Contact.test.jsx src/utils/contact.test.js src/App.test.jsx`

Expected: PASS.

### Task 5: Restaurar geometria e finalizar documentação

**Files:**
- Modify: `src/styles.css`
- Modify: `README.md`

**Interfaces:**
- Consumes: classes `.header-utilities`, `.language-switch` e `.theme-toggle`.
- Maintains: todas as dimensões de conteúdo presentes no commit `ab1bc49`.

- [ ] **Step 1: Limitar mudanças geométricas ao Header**

Desktop:

```css
.header-content {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
}

.header-utilities {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 18px;
  border-left: 1px solid var(--border);
}
```

Mobile:

```css
.header-content {
  grid-template-columns: minmax(0, 1fr) auto;
}

.site-header nav {
  grid-column: 1 / -1;
  grid-row: 2;
}
```

Não modificar regras de `h1`, `.container`, `.section-block`, `.button`, `.avatar-placeholder`, `.project-card`, `.timeline` ou grids das seções.

- [ ] **Step 2: Atualizar README**

Documentar idioma global, português inicial, ausência de persistência do idioma e posição dos controles no Header.

- [ ] **Step 3: Executar verificação automatizada completa**

Run: `npm test`

Expected: todos os testes PASS.

Run: `npm run build`

Expected: build Vite concluído sem erros.

Run: `git diff --check`

Expected: nenhuma saída de erro.

- [ ] **Step 4: Verificar visualmente**

Executar o Vite e usar browser automation em 1280px e 390px. Confirmar português inicial, inglês global, tema claro/escuro, controles à direita, ausência de overflow horizontal e preservação visual das seções.

- [ ] **Step 5: Criar commits e publicar**

```bash
git add src
git commit -m "feat: add global portfolio localization"
git add README.md docs/superpowers/plans/2026-08-27-global-language-and-header-ux.md
git commit -m "docs: document global language behavior"
git push origin contact-email-resend
```
