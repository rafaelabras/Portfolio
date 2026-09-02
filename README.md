# Portfólio pessoal em React

Portfólio profissional de Guilherme Horta Dias, Product Owner e estudante de Engenharia de Software na PUC Minas. O conteúdo apresenta sua formação, trajetória na Supermix, atuação no SIAC Web e interesse na integração entre produto, negócio, processos, tecnologia e inteligência artificial.

## Funcionalidades

- Apresentação inicial com chamadas para projetos e contato.
- Interface completa em português e inglês, controlada pelo cabeçalho.
- Timeline de projetos e experiências profissionais, com destaque para o SIAC Web.
- Timeline da trajetória profissional na Supermix, com período, função, descrição e competências.
- Formulário de contato com validação de nome, e-mail e mensagem.
- Envio de e-mail pelo servidor com Vercel Functions e Resend.
- E-mail responsivo com apresentação visual, dados do remetente e ação de resposta.
- Modos claro e escuro com preferência persistida no navegador.
- Ícones com acesso ao e-mail e aos perfis profissionais no GitHub e LinkedIn.
- Navegação por âncoras, foco visível e link para pular ao conteúdo.
- Layout responsivo para desktop, tablet e dispositivos móveis.
- Testes automatizados dos principais comportamentos.

## Tecnologias

- React 19
- Vite 6
- JavaScript com JSX
- CSS responsivo
- Vitest
- Testing Library
- jsdom
- Vercel Functions
- Resend

## Estrutura principal

```text
api/
└── contact.js        # Endpoint serverless publicado pela Vercel
server/
├── contact.js        # Validação e montagem segura do e-mail
└── contact.test.js   # Testes do endpoint
src/
├── components/       # Cabeçalho, rodapé e componentes compartilhados
├── data/             # Projetos e experiências profissionais em PT e EN
├── sections/         # Seções principais do portfólio
├── utils/            # Validação e cliente HTTP do formulário
├── App.jsx           # Composição da página
├── main.jsx          # Inicialização do React
└── styles.css        # Estilos globais e responsivos
.env.example          # Exemplo das variáveis necessárias
```

Os arquivos de teste ficam próximos dos componentes e utilitários correspondentes, usando o sufixo `.test.jsx` ou `.test.js`.

## Pré-requisitos

- Node.js em uma versão LTS recente.
- npm, fornecido com o Node.js.

## Instalação

Clone o repositório, acesse sua pasta e instale as dependências:

```bash
npm install
```

## Desenvolvimento

Para trabalhar apenas na interface, inicie o Vite:

```bash
npm run dev
```

O Vite informará no terminal o endereço local da aplicação.

Para testar também o endpoint `/api/contact` localmente, configure as variáveis descritas abaixo e execute o projeto pela Vercel CLI:

```bash
npx vercel dev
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
npm run preview
```

## Como funciona o formulário

O formulário faz validações no navegador e envia uma requisição `POST` em JSON para `/api/contact`. A função valida os dados novamente, bloqueia o campo antispam, escapa o conteúdo inserido pelo visitante e solicita o envio ao Resend. A mensagem recebida usa um template HTML responsivo, inclui uma versão em texto simples e oferece uma ação direta para responder ao visitante. O visitante recebe na própria página a confirmação ou a mensagem de erro, sem depender de um aplicativo de e-mail instalado.

## Modos claro e escuro

O seletor no cabeçalho usa a preferência de cores do sistema na primeira visita. Quando o visitante escolhe outro modo, a seleção é armazenada em `localStorage` e reutilizada nos próximos acessos.

## Idiomas

O site sempre inicia em português. Os controles `PT / EN`, posicionados no grupo utilitário à direita do cabeçalho, traduzem navegação, apresentação, formação, projetos, experiências, formulário, validações, mensagens e rodapé sem recarregar a página. A seleção de idioma não é persistida entre acessos.

O destinatário não fica gravado no código: ele é definido pela variável `CONTACT_RECIPIENT` da Vercel.

## Configuração do envio de e-mail

As variáveis necessárias estão documentadas em `.env.example`:

- `RESEND_API_KEY`: chave secreta da API do Resend. Nunca publique esse valor no Git.
- `CONTACT_RECIPIENT`: endereço que recebe as mensagens do formulário.
- `CONTACT_FROM_EMAIL`: remetente verificado no Resend. Para testes iniciais, pode ser usado `Portfolio <onboarding@resend.dev>` dentro das restrições da conta.

Depois de autenticar a Vercel CLI, vincule o diretório ao projeto e configure o ambiente de produção:

```bash
npx vercel link --yes --project portfoliolabsoftware
npx vercel env add RESEND_API_KEY production --sensitive
npx vercel env add CONTACT_RECIPIENT production
npx vercel env add CONTACT_FROM_EMAIL production
npx vercel --prod
```

Para trocar o e-mail recebedor, altere somente `CONTACT_RECIPIENT` nas configurações do projeto na Vercel, ou remova e adicione novamente essa variável pela CLI. Em seguida, faça um novo deploy para aplicar o valor atualizado. Para usar um remetente próprio, primeiro verifique o domínio no Resend e atualize `CONTACT_FROM_EMAIL`.

## Conteúdo profissional

O conteúdo principal é organizado nestes arquivos:

- `src/i18n/translations.js`: apresentação, formação, cursos e textos de interface em português e inglês.
- `src/data/projects.js`: projetos, produtos e iniciativas profissionais.
- `src/data/experiences.js`: trajetória profissional e competências.
- `src/utils/contact.js`: validações no navegador e envio para a API.
- `server/contact.js`: validação do servidor e conteúdo da mensagem enviada.
- Variável `CONTACT_RECIPIENT`: endereço que recebe as mensagens.
- `src/sections/Contact.jsx`: canais de contato e referências sociais.
- `src/components/Footer.jsx`: texto do rodapé.

Os canais configurados atualmente são:

- E-mail: [guilhermehdias2007@gmail.com](mailto:guilhermehdias2007@gmail.com)
- GitHub: [GuilhermeHortaDias](https://github.com/GuilhermeHortaDias)
- LinkedIn: [Guilherme Horta Dias](https://www.linkedin.com/in/guilherme-horta-dias-54283b248/)

## Perfil apresentado

O portfólio posiciona Guilherme na interseção entre produto, análise de negócios, processos e tecnologia. A formação inclui Engenharia de Software na PUC Minas, Desenvolvimento Mobile no COTEMIG e cursos de Product Manager e Product Discovery da PM3. A experiência apresentada acompanha a evolução de aprendiz a estágio em Análise de Dados e, depois, Analista de Negócios/Product Owner na Supermix.

As competências são apresentadas de forma contextual nas experiências e no SIAC Web, sem níveis ou métricas artificiais. Os links de contato, GitHub e LinkedIn são reais.

## Autores

Projeto acadêmico desenvolvido por **Guilherme Horta, Lucas Duarte e Rafael Abras**.
