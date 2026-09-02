# Portfólio pessoal em React

Portfólio profissional de **Lucas Duarte**, desenvolvedor de software com foco em automação de processos e inteligência artificial, estudante de Engenharia de Software na PUC Minas. O conteúdo apresenta sua formação, experiências com RAG, n8n e desenvolvimento full-stack, o projeto Alimentação para Todos e seus canais de contato.

Site publicado: [aula.lucappis.tech](https://aula.lucappis.tech)

## Funcionalidades

- Apresentação inicial com chamadas para projetos e contato.
- Interface completa em português e inglês, controlada pelo cabeçalho.
- Timeline de projetos com link para o repositório no GitHub.
- Timeline de experiências profissionais, com período, função, descrição e competências.
- Formulário de contato com validação de nome, e-mail e mensagem.
- Envio de e-mail pelo servidor com Resend.
- E-mail responsivo com apresentação visual, dados do remetente e ação de resposta.
- Modos claro e escuro com preferência persistida no navegador.
- Ícones com acesso ao e-mail, WhatsApp e aos perfis profissionais no GitHub e LinkedIn.
- Navegação por âncoras, foco visível e link para pular ao conteúdo.
- Layout responsivo para desktop, tablet e dispositivos móveis.
- Testes automatizados dos principais comportamentos.

## Tecnologias

- React 19
- Vite 6
- JavaScript com JSX
- CSS responsivo
- Node.js (servidor de aplicação em produção)
- Vitest
- Testing Library
- jsdom
- Resend

## Dependências e frameworks

| Dependência | Papel no projeto |
| --- | --- |
| `react`, `react-dom` | Biblioteca de interface e renderização |
| `resend` | Envio do e-mail do formulário de contato |
| `vite`, `@vitejs/plugin-react` | Build e servidor de desenvolvimento |
| `vitest`, `jsdom`, `@testing-library/*` | Testes automatizados |

## Estrutura principal

```text
api/
└── contact.js        # Endpoint serverless (formato Vercel Functions)
server/
├── contact.js        # Validação e montagem segura do e-mail
├── contact.test.js   # Testes do endpoint
└── server.js         # Servidor de produção: arquivos estáticos + /api/contact
src/
├── components/       # Cabeçalho, rodapé e componentes compartilhados
├── data/              # Projetos e experiências profissionais em PT e EN
├── i18n/              # Contexto de idioma e traduções
├── sections/          # Seções principais do portfólio
├── utils/             # Validação e cliente HTTP do formulário
├── App.jsx            # Composição da página
├── main.jsx           # Inicialização do React
└── styles.css         # Estilos globais e responsivos
Dockerfile            # Build do front e imagem de produção
docker-compose.yml     # Orquestração do container na VPS
.env.example           # Exemplo das variáveis necessárias
```

Os arquivos de teste ficam próximos dos componentes e utilitários correspondentes, usando o sufixo `.test.jsx` ou `.test.js`.

## Pré-requisitos

- Node.js em uma versão LTS recente.
- npm, fornecido com o Node.js.

## Instalação

Clone o repositório, acesse sua pasta e instale as dependências:

```bash
git clone -b lucas https://github.com/rafaelabras/Portfolio.git
cd Portfolio
npm install
```

## Desenvolvimento

Para trabalhar apenas na interface, inicie o Vite:

```bash
npm run dev
```

O Vite informará no terminal o endereço local da aplicação.

Para testar também o endpoint `/api/contact` localmente, copie `.env.example` para `.env`, preencha as variáveis e execute o servidor de produção local:

```bash
npm run build
npm run start
```

## Testes

Execute toda a suíte uma vez:

```bash
npm test
```

## Build de produção

Gere os arquivos otimizados:

```bash
npm run build
```

Para visualizar o build localmente:

```bash
npm run start
```

O comando `npm run start` sobe o servidor em `server/server.js`, que entrega os arquivos de `dist/` e expõe `POST /api/contact` na mesma origem, evitando problemas de CORS.

## Como funciona o formulário

O formulário faz validações no navegador e envia uma requisição `POST` em JSON para `/api/contact`. O servidor valida os dados novamente, bloqueia o campo antispam, escapa o conteúdo inserido pelo visitante e solicita o envio ao Resend. A mensagem recebida usa um template HTML responsivo, inclui uma versão em texto simples e oferece uma ação direta para responder ao visitante. O visitante recebe na própria página a confirmação ou a mensagem de erro, sem depender de um aplicativo de e-mail instalado.

O destinatário não fica gravado no código: ele é definido pela variável de ambiente `CONTACT_RECIPIENT`.

## Modos claro e escuro

O seletor no cabeçalho usa a preferência de cores do sistema na primeira visita. Quando o visitante escolhe outro modo, a seleção é armazenada em `localStorage` e reutilizada nos próximos acessos.

## Idiomas

O site sempre inicia em português. Os controles `PT / EN`, posicionados no grupo utilitário à direita do cabeçalho, traduzem navegação, apresentação, formação, projetos, experiências, formulário, validações, mensagens e rodapé sem recarregar a página. A seleção de idioma não é persistida entre acessos.

## Configuração do envio de e-mail

As variáveis necessárias estão documentadas em `.env.example`:

- `RESEND_API_KEY`: chave secreta da API do Resend. Nunca publique esse valor no Git.
- `CONTACT_RECIPIENT`: endereço que recebe as mensagens do formulário (`lucasbatistasuarte@gmail.com`).
- `CONTACT_FROM_EMAIL`: remetente verificado no Resend. Para testes iniciais, pode ser usado `Portfolio <onboarding@resend.dev>` — nesse modo o Resend entrega apenas para o e-mail dono da conta.

Crie uma conta no [Resend](https://resend.com) com o e-mail `lucasbatistasuarte@gmail.com`, gere uma chave de API e configure o `.env` (local) ou o `docker-compose.yml`/ambiente da VPS (produção) com os três valores.

## Hospedagem na nuvem

O site está publicado em [aula.lucappis.tech](https://aula.lucappis.tech), servido por uma VPS Ubuntu com:

- **Docker**: o container `portfolio-lucas` sobe o servidor Node (`server/server.js`), que serve o build do Vite e a API de contato na porta 3000 interna, publicada apenas em `127.0.0.1:3400`.
- **nginx**: proxy reverso com HTTPS, terminando TLS para o domínio `aula.lucappis.tech` e repassando para o container.
- **Let's Encrypt (Certbot)**: emissão e renovação automática do certificado.

### Atualizar o deploy

Na VPS, dentro da pasta do projeto:

```bash
git fetch origin && git checkout lucas && git pull origin lucas
docker compose up -d --build
```

## Conteúdo profissional

O conteúdo principal é organizado nestes arquivos:

- `src/i18n/translations.js`: apresentação, formação, cursos e textos de interface em português e inglês.
- `src/data/projects.js`: projetos, com link para o repositório no GitHub.
- `src/data/experiences.js`: trajetória profissional e competências.
- `src/utils/contact.js`: validações no navegador e envio para a API.
- `server/contact.js`: validação do servidor e conteúdo da mensagem enviada.
- Variável `CONTACT_RECIPIENT`: endereço que recebe as mensagens.
- `src/sections/Contact.jsx`: canais de contato e referências sociais.
- `src/components/Footer.jsx`: texto do rodapé.

Os canais configurados atualmente são:

- E-mail: [lucasbatistasuarte@gmail.com](mailto:lucasbatistasuarte@gmail.com)
- WhatsApp: [+55 (31) 98267-8631](https://wa.me/5531982678631)
- GitHub: [caslulu](https://github.com/caslulu)
- LinkedIn: [Lucas Duarte](https://www.linkedin.com/in/lucasduarteedev/)

## Perfil apresentado

O portfólio posiciona Lucas na interseção entre automação de processos, inteligência artificial e desenvolvimento full-stack. A formação inclui Engenharia de Software na PUC Minas e o CS50 de Harvard. As experiências apresentam o trabalho atual com arquiteturas de RAG, automações com n8n e backend em C#/Java, além do freelance em Python com Flask e Playwright. A timeline de projetos reúne o Auto_Quotes (cotações automáticas), a plataforma de doações Alimentação para Todos, a automação de WhatsApp e o eFinance, todos com link para o repositório no GitHub.

As competências são apresentadas de forma contextual nas experiências e nos projetos, sem níveis ou métricas artificiais.

## Autores

Estrutura de front-end desenvolvida em conjunto com **Guilherme Horta** e **Rafael Abras**. Conteúdo, personalização, back-end de contato e hospedagem desta versão por **Lucas Duarte**.