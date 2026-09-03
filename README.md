# Portfólio pessoal em React

Portfólio de Rafael Abras, estudante de Engenharia de Software na PUC Minas, com foco em backend, APIs, sistemas web, automações e soluções com inteligência artificial.

## Site publicado

O portfólio está disponível em [rafael-portfolio-navy.vercel.app](https://rafael-portfolio-navy.vercel.app).

## Funcionalidades

- Conteúdo em português e inglês.
- Modos claro e escuro com preferência persistida.
- Projeto TeachUP e experiências na Mais Dados Digital e na PUC Minas.
- Formulário de contato com validação de campos e proteção antispam.
- Envio direto pelo EmailJS com o serviço e template já configurados.
- Navegação acessível e layout responsivo.

## Tecnologias

- React 19
- Vite 6
- EmailJS
- Vitest e Testing Library
- CSS responsivo
- Vercel

## Como usar

- Use o menu para navegar entre apresentação, projetos, experiências e contato.
- Alterne entre português e inglês pelo controle `PT / EN` no cabeçalho.
- Altere o tema claro ou escuro pelo botão ao lado do seletor de idioma.
- Envie uma mensagem pelo formulário de contato; os campos são validados antes do envio pelo EmailJS.

## Desenvolvimento local

### Pré-requisitos

- Node.js em versão LTS recente.
- npm.

### Instalação e execução

```bash
git clone https://github.com/rafaelabras/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`.

## Testes e build

```bash
npm test
npm run build
```

Os arquivos prontos para publicação são gerados na pasta `dist`.

## Publicação

O projeto é publicado gratuitamente na Vercel. Para criar uma nova versão de produção depois de alterar o código, execute na raiz do projeto:

```bash
npx vercel --prod
```

## Formulário de contato

O formulário valida nome, e-mail e mensagem antes de enviar os dados diretamente ao EmailJS. A configuração está em `src/config/emailjs.js` e usa o serviço `service_56zy6y9` e o template `template_8e4gkig`, que recebem as variáveis `to_name`, `from_name`, `from_email` e `message`.

Como esses identificadores do EmailJS são públicos, não há variáveis de ambiente ou função de servidor para configurar. Para trocar o destinatário ou o template, atualize a configuração no painel do EmailJS e, se necessário, os identificadores em `src/config/emailjs.js`.

## Contato

- E-mail: [rafaelabraslessa@gmail.com](mailto:rafaelabraslessa@gmail.com)
- GitHub: [rafaelabras](https://github.com/rafaelabras)
- LinkedIn: [Rafael Abras](https://www.linkedin.com/in/rafaelabras)
