# Portfólio pessoal em React

Modelo de portfólio pessoal desenvolvido com React e Vite. O projeto usa apenas dados fictícios para demonstrar apresentação profissional, projetos, experiências e contato sem expor informações ou perfis reais.

## Funcionalidades

- Apresentação inicial com chamadas para projetos e contato.
- Interface completa em português e inglês, controlada pelo cabeçalho.
- Timeline de projetos gerada a partir de dados mockados.
- Timeline de experiências com período, organização, descrição e competências.
- Formulário de contato com validação de nome, e-mail e mensagem.
- Envio de e-mail pelo servidor com Vercel Functions e Resend.
- E-mail responsivo com apresentação visual, dados do remetente e ação de resposta.
- Modos claro e escuro com preferência persistida no navegador.
- Ícones e referências sociais demonstrativas sem URLs vinculadas.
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
├── data/             # Projetos e experiências mockados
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

O site sempre inicia em português. Os controles `PT / EN`, posicionados no grupo utilitário à direita do cabeçalho, traduzem navegação, apresentação, seções, dados mockados, formulário, validações, mensagens e rodapé sem recarregar a página. A seleção de idioma não é persistida entre acessos.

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

## Personalização

Antes de publicar uma versão real, revise principalmente:

- `src/sections/Hero.jsx`: nome, função e apresentação inicial.
- `src/sections/About.jsx`: textos em português e inglês.
- `src/data/projects.js`: projetos e tecnologias.
- `src/data/experiences.js`: experiências e competências.
- `src/utils/contact.js`: validações no navegador e envio para a API.
- `server/contact.js`: validação do servidor e conteúdo da mensagem enviada.
- Variável `CONTACT_RECIPIENT`: endereço que recebe as mensagens.
- `src/sections/Contact.jsx`: canais de contato e referências sociais.
- `src/components/Footer.jsx`: texto do rodapé.

As referências a GitHub e LinkedIn são apenas rótulos visuais. Para uma versão real, elas podem ser substituídas por âncoras com URLs válidas e descrições acessíveis.

## Dados demonstrativos

Todos os nomes de pessoas, empresas, instituições, projetos, endereços e períodos são genéricos ou fictícios. Nenhum link externo de perfil ou projeto está configurado nesta versão.

## Autores

Projeto acadêmico desenvolvido por **Guilherme Horta, Lucas Duarte e Rafael Abras**.
