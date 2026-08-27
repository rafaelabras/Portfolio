# Idioma global e organização dos controles do cabeçalho

## Objetivo

Melhorar a experiência do portfólio sem alterar as dimensões já estabelecidas para tipografia, containers, cards, botões, avatar, seções ou breakpoints. O seletor de idioma deve sair da seção “Sobre mim”, passar para o cabeçalho e controlar todo o conteúdo visível da página.

## Comportamento do idioma

- A página sempre inicia em português (`pt-BR`) a cada carregamento.
- O visitante pode alternar entre português e inglês pelo cabeçalho.
- A seleção vale para a sessão renderizada e não é salva no navegador.
- A troca atualiza o atributo `lang` do documento.
- Todo texto visível e toda descrição acessível controlada pela aplicação deve acompanhar o idioma selecionado.
- GitHub, LinkedIn, nomes de tecnologias e outros nomes próprios permanecem iguais quando não precisam de tradução.

## Conteúdo traduzido

A tradução cobre:

- link para pular ao conteúdo;
- navegação e identificação da marca;
- apresentação inicial, botões e descrição da imagem genérica;
- título, texto e informações da seção Sobre;
- títulos, descrições e rótulos acessíveis de Projetos;
- períodos textuais, cargos, organizações, descrições, competências e rótulos de Experiências;
- título, instruções, campos, placeholders, validações, estados e mensagens do formulário de Contato;
- texto e rótulos acessíveis do rodapé.

## Arquitetura

Um `LanguageProvider` manterá o idioma atual e disponibilizará o conteúdo traduzido por contexto React. Um hook pequeno permitirá que Header, seções e Footer consumam o idioma sem prop drilling.

Os textos gerais ficarão em um catálogo central. Os dados de projetos e experiências continuarão nos módulos de dados correspondentes, organizados por idioma para preservar a separação entre conteúdo e apresentação.

A validação do formulário receberá o idioma atual para produzir erros locais traduzidos. Erros externos de envio serão apresentados como uma mensagem genérica no idioma selecionado, evitando expor detalhes do provedor.

## Cabeçalho

No desktop, o cabeçalho terá três áreas:

1. marca à esquerda;
2. navegação principal;
3. grupo utilitário no extremo direito.

O grupo utilitário conterá o seletor `PT / EN` e o botão de tema. Uma borda vertical e espaçamento próprio separarão esses controles da navegação.

No mobile, marca e utilitários ficarão na primeira linha, enquanto a navegação ocupará uma segunda linha com rolagem horizontal quando necessário. O grupo utilitário permanecerá à direita.

## Preservação das dimensões

As regras existentes anteriores à adição do tema serão preservadas para:

- tamanhos e pesos tipográficos;
- largura de containers;
- altura e preenchimento dos botões de conteúdo;
- dimensões do avatar;
- grids, cards e timelines;
- espaçamento vertical das seções;
- breakpoints responsivos.

As novas regras de layout serão limitadas ao Header e aos controles utilitários. Alterações de cor necessárias ao modo escuro não modificarão geometria.

## Acessibilidade e experiência

- O seletor de idioma usará botões com `aria-pressed` e nomes completos nos rótulos acessíveis.
- O botão de tema continuará indicando a ação disponível.
- O foco por teclado permanecerá visível.
- O idioma do documento será sincronizado com o conteúdo atual.
- A troca de idioma não recarregará a página nem perderá os dados digitados no formulário.
- O layout não deve apresentar overflow horizontal fora da navegação móvel intencional.

## Testes e verificação

Os testes automatizados devem confirmar:

- português como idioma inicial;
- tradução global ao selecionar inglês;
- retorno completo ao português;
- ausência do seletor dentro da seção Sobre;
- tradução das validações e estados do formulário;
- manutenção do estado digitado ao trocar o idioma;
- continuidade do comportamento do tema.

A verificação final incluirá suíte completa, build de produção e inspeção visual em desktop e mobile, nos modos claro e escuro e nos dois idiomas.

## Git e entrega

Todo o trabalho será feito na branch `contact-email-resend`. Serão criados commits descritivos e feito push na mesma branch, sem abertura de Pull Request.
