# Lista de Compras

Aplicativo web para organizar compras por mercado, controlar quantidades e preços e ver o valor total da compra atualizado em tempo real. Os dados ficam salvos no próprio aparelho, e o app pode ser instalado no celular (PWA).

*Aplicação no ar:* [PREENCHER: link da Vercel]

[PREENCHER: print ou GIF da aplicação]

## Sumário

- [O problema e o público](#o-problema-e-o-público)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Scripts disponíveis](#scripts-disponíveis)
- [Arquitetura e responsabilidades](#arquitetura-e-responsabilidades)
- [Modelo de dados](#modelo-de-dados)
- [Instalando como aplicativo (PWA)](#instalando-como-aplicativo-pwa)
- [Decisões técnicas](#decisões-técnicas)
- [Testes e integração contínua](#testes-e-integração-contínua)
- [Como o grupo trabalhou](#como-o-grupo-trabalhou)
- [Uso de IA e registro de prompts](#uso-de-ia-e-registro-de-prompts)
- [Limitações conhecidas e melhorias futuras](#limitações-conhecidas-e-melhorias-futuras)
- [Equipe](#equipe)

## O problema e o público

*Público:* pessoas que fazem a feira e outras compras de mercado.

*Problema:* antes de programar, o grupo entrevistou pessoas sobre como montam a lista e o que atrapalha na hora da compra. A dificuldade mais citada foi *ficar recalculando os valores* durante a feira.

*Solução:* o app soma o total sozinho a cada alteração. A pessoa informa o produto, o preço unitário e a quantidade, e o total aparece na hora.

O escopo da primeira versão veio dessas entrevistas. Login, cadastro e banco de dados ficaram de fora, porque nenhuma entrevista pediu e eles aumentariam muito a complexidade e o risco do prazo.

## Funcionalidades

*Listas*

- Criar listas com o nome do mercado
- Atalhos de listas recomendadas, com nome sugerido e editável
- Ver todas as listas na tela inicial, com a quantidade de itens de cada uma
- Excluir listas pelo modo *Editar*, com confirmação

*Produtos*

- Adicionar produto com nome, preço unitário e quantidade
- Editar e remover produto (a remoção pede confirmação)
- Validação dos campos: nome obrigatório, preço maior que zero e quantidade inteira maior que zero

*Totais*

- Valor total da compra, atualizado a cada alteração
- Subtotal de cada produto (quantidade × preço unitário)
- Valores formatados em reais (R$)

*Dados*

- As listas são salvas automaticamente no navegador (localStorage)
- O app pode ser instalado no celular ou no computador (PWA)

> O preço é o *preço unitário que vale para a quantidade comprada*. Se o mercado cobra menos a partir de certa quantidade (preço de atacado), a pessoa digita o preço que vale para aquela compra, e o app só multiplica.

## Tecnologias

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) (manifest e service worker)
- [ESLint](https://eslint.org/) com typescript-eslint e regras de React Hooks
- Hospedagem: [Vercel](https://vercel.com/)

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org/) (versão LTS), npm e Git.

bash
# Clone o repositório
git clone https://github.com/flaviocost/lista-de-compras.git

# Entre na pasta do projeto
cd lista-de-compras

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev


Abra no navegador o endereço mostrado no terminal (normalmente http://localhost:5173).

Para testar a versão de produção, que é a necessária para o PWA:

bash
npm run build
npm run preview


## Scripts disponíveis

| Comando           | O que faz                                       |
| ----------------- | ----------------------------------------------- |
| npm run dev     | Inicia o servidor de desenvolvimento            |
| npm run build   | Verifica os tipos com TypeScript e gera a build |
| npm run preview | Serve localmente a build de produção            |
| npm run lint    | Executa o ESLint em todo o projeto              |

[PREENCHER: acrescente aqui o script de testes, se existir]

## Arquitetura e responsabilidades

O código segue o Princípio da Responsabilidade Única (SRP): cada arquivo tem um papel só. O App.tsx ficou menor depois de uma refatoração, que tirou dele a formatação, o cálculo, o estado e as partes da interface.

| Arquivo ou pasta                | Responsabilidade                                                    |
| ------------------------------- | ------------------------------------------------------------------- |
| src/main.tsx                  | Ponto de entrada da aplicação                                       |
| src/App.tsx                   | [PREENCHER: o que sobrou no App depois da refatoração]              |
| src/item.ts                   | Tipos ItemCompra e ListaCompras                                 |
| src/armazenamento.ts          | Ler, validar e gravar as listas no localStorage                   |
| [PREENCHER: pasta de componentes] | Partes da interface (telas, formulário, cartões)                  |
| [PREENCHER: arquivo do hook]    | Estado das listas e operações (criar e excluir lista, adicionar, editar e remover produto) |
| [PREENCHER: arquivo dos formatadores] | Formatação de dinheiro e cálculo do total                     |
| vite.config.ts                | Configuração do Vite e do PWA (manifest e service worker)           |

*Exemplo de refatoração:* as três listas recomendadas (festa, casa de férias e farmácia) tinham o mesmo código repetido três vezes. Elas passaram a ser uma lista de dados percorrida por um único trecho de código. [PREENCHER: confirme se foi isso que o grupo fez]

## Modelo de dados

Definido em src/item.ts:

ts
type ItemCompra = {
  id: string;
  nome: string;
  quantidade: number;
  precoUnitarioCentavos: number;
};

type ListaCompras = {
  id: string;
  nome: string;
  produtos: ItemCompra[];
};


As listas são guardadas como um array JSON no localStorage, na chave lista-de-compras:listas.

## Instalando como aplicativo (PWA)

Com o app publicado, abra o link no navegador:

- *Android (Chrome):* menu ⋮, depois Instalar app ou Adicionar à tela inicial
- *Computador (Chrome ou Edge):* ícone de instalação na barra de endereço
- *iPhone (Safari):* botão de compartilhar, depois Adicionar à Tela de Início

Depois de instalado, o app abre em tela cheia, sem a barra do navegador.

## Decisões técnicas

- *Preços em centavos:* os valores são números inteiros (precoUnitarioCentavos) para evitar erros de arredondamento de ponto flutuante nas somas. A conversão para reais só acontece na exibição.
- *O total é calculado, não guardado:* ele sai dos produtos a cada renderização, então não existe o risco de ficar desatualizado.
- *Validação dos dados salvos:* ao carregar, cada lista e cada produto passam por funções de verificação. Dados corrompidos são descartados em vez de quebrar o app.
- *Tolerância a falhas de armazenamento:* se o localStorage estiver cheio ou bloqueado, a leitura e a gravação falham sem derrubar o app.
- *Estado imutável:* as atualizações usam map, filter e spread, sem alterar o estado diretamente.
- *Segurança de dependências:* o npm audit apontou vulnerabilidades moderadas no pacote minimatch, e a versão foi forçada para 11.0.5, fora da faixa vulnerável, pelo campo overrides do package.json.
- *Sem login e sem banco na v1:* decisão de escopo, explicada acima.

## Testes e integração contínua

[PREENCHER: descreva os testes automatizados (o que cobrem) e o fluxo de GitHub Actions em .github/workflows (o que roda a cada push e Pull Request). Se algum deles não existir, apague esta seção em vez de prometer.]

## Como o grupo trabalhou

- *Git:* fluxo de branches por tarefa, commits semânticos (feat, fix, docs, refactor) e Pull Requests com revisão. A main é protegida e só recebe código por Pull Request aprovado.
- *Organização:* Scrum leve, com backlog e quadro Kanban no GitHub Projects. [PREENCHER: confirme se o quadro foi usado]
- *Divisão do trabalho:* cada pessoa ficou com cartões próprios, descritos na seção Equipe.

## Uso de IA e registro de prompts

A IA generativa foi usada como copiloto: o grupo decidiu a arquitetura, validou o código e é responsável por ele. Os prompts mais significativos de cada pessoa estão em [docs/prompts](docs/prompts), com o contexto, a resposta e o que foi ajustado.

## Limitações conhecidas e melhorias futuras

*Limitações*

- O app *ainda não funciona sem internet*: ele é instalável, mas o modo offline não foi concluído.
- Os dados ficam só no aparelho, então não aparecem em outro celular.
- Não há login.

*Melhorias futuras*

- Funcionamento offline completo
- Marcar produtos como comprados
- Compartilhar listas
- Categorias de produtos
- Exportar e importar listas
- Login e banco de dados

## Equipe

| Membro                         | GitHub                | Responsabilidades                                                      |
| ------------------------------ | --------------------- | ---------------------------------------------------------------------- |
| Flávio Felipe                  | @flaviocost           | Estrutura do projeto, deploy, PWA, organização do grupo [PREENCHER: CI, testes e refatoração, se 0] |
| Dwiestt lima | [PREENCHER: @usuario] | [PREENCHER: o que entregou]                                            |
| João Lucas   | [PREENCHER: @lucassanntos] | [PREENCHER: back-end, adicionar item e total, editar e remover]                                            |
