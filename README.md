# Portfólio — Protótipo inicial

Protótipo inicial de um portfólio pessoal desenvolvido para o **Lab01S01 — Planejamento e prototipação do site**.

O objetivo desta primeira entrega é validar a organização visual, a estrutura da página e a navegação entre as seções antes da implementação das funcionalidades avançadas.

## Wireframes

Os wireframes apresentam as versões desktop e mobile em média fidelidade.

![Wireframes do portfólio](./docs/lab01s01-wireframes-preview.png)

O arquivo vetorial pode ser importado no Figma:

- [Wireframes editáveis em SVG](./docs/lab01s01-wireframes-figma.svg)

## Protótipo inicial do front-end

![Protótipo inicial desenvolvido em React](./docs/prototipo-inicial.png)

## Funcionalidades desta etapa

- Cabeçalho com identidade provisória e navegação principal.
- Links entre Início, Sobre, Projetos, Experiência e Contato.
- Área principal com apresentação profissional.
- Seções iniciais para projetos e experiência.
- Formulário visual de contato, ainda sem integração com serviços externos.
- Rodapé com links profissionais.
- Layout responsivo para desktop e dispositivos móveis.

## Tecnologias utilizadas nesta versão

- React
- Vite
- JavaScript com JSX
- CSS responsivo
- Git e GitHub para versionamento
- Figma para wireframes e prototipação

## Tecnologias previstas para as próximas etapas

- TypeScript
- Tailwind CSS
- Animações com Motion
- Alternância entre tema claro e escuro
- Suporte a Português e Inglês
- Integração do formulário de contato
- Publicação na Vercel

## Estrutura inicial

```text
portfolio-lab01s01/
├── docs/
│   ├── lab01s01-wireframes-figma.svg
│   ├── lab01s01-wireframes-preview.png
│   └── prototipo-inicial.png
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── SectionTitle.jsx
│   ├── data/
│   │   └── projects.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   └── Projects.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Como executar

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para visualizar o protótipo.

## Build de produção

```bash
npm run build
```

## Checklist do Lab01S01

- [x] Repositório GitHub com README inicial.
- [x] Wireframes desktop e mobile em média fidelidade.
- [x] Protótipo inicial desenvolvido com React.
- [x] Navegação entre as seções.
- [x] Cabeçalho, área de conteúdo e rodapé.
- [x] README com imagens, descrição, tecnologias e estrutura inicial.

## Autor

Desenvolvido por **[SEU NOME]**.
