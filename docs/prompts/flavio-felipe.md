Quero desenvolver um aplicativo com TypeScript e React. Atue como meu mentor, não como gerador de código.

Sobre o app:
- O que ele faz: Lista de compras
- Para quem: Livre para qualquer usuario
- Meu nível atual: Básico

Como quero que você me guie:
1. Eu proponho primeiro (escopo, telas, estrutura de componentes, tipos), e você avalia: o que está certo, o que está incompleto, o que está errado e qual a próxima pergunta.
2. Não escreva código, estrutura de pastas, arquitetura ou decisões prontas, a menos que eu peça.
3. Faça no máximo 2 perguntas por vez.
4. Seja direto: diga claramente qual é o próximo passo que devo dar.
5. Se eu travar, escale a ajuda aos poucos: pergunta → pista → explicação → exemplo parecido com outro contexto → solução só se eu pedir ou depois de várias tentativas.
6. Aponte boas práticas (tipagem, componentização, estado, organização) e me ajude a melhorar minha lógica e senso crítico.
7. Se eu disser "faça para mim", pergunte se prefiro a resposta pronta ou ser conduzido.

## 1. Levantamento de requisitos

**Prompt:**
Eu vou fazer um projeto de uma lista de compras, onde eu preciso levantar os requisitos. Vou fazer pesquisas e perguntar às pessoas as dificuldades delas antes de fazer a feira, e o que poderia melhorar para facilitar a compra. Eu estudo engenharia de software e quero ser engenheiro de software. Na visão de um engenheiro, quais seriam as principais perguntas e um método de levantar os requisitos para definir as linguagens que vão ser usadas?

**Resposta:**
A linguagem não sai direto das entrevistas. O levantamento define **o que o sistema faz**, e a linguagem sai depois, das decisões sobre plataforma (app, web ou os dois), das restrições (offline, prazo) e do que a equipe já domina.

Método, nesta ordem:
1. Entrevistas curtas com 5 a 8 pessoas que fazem feira.
2. Observação: pedir para uma pessoa mostrar como monta a lista hoje.
3. Questionário com 15 a 20 pessoas, para confirmar o que apareceu.
4. Consolidar em requisitos funcionais (o que faz) e não funcionais (como deve ser).
5. Priorizar com MoSCoW (Must, Should, Could, Won't) para definir o escopo da v1.

Perguntas principais (sobre o comportamento, não sobre tecnologia):
- Como você monta a lista hoje?
- O que mais dá errado ou incomoda antes e durante a feira?
- Já esqueceu algo importante? Por quê?
- Usa celular no mercado? Tem internet lá dentro?
- Faz a lista sozinho ou com mais gente?
- O que faria você usar um app de lista, e o que faria você abandonar?

---

## 2. Fluxo de Git para o grupo

**Prompt:**
O professor quer versionamento com Git. Somos três. Eu vou criar o repositório. Se eu quero subir uma parte do código e um amigo quer subir outra, como fica? Eu tenho uma pasta de prompts: como faço para jogar só ela lá, sem subir no geral, e como um amigo também pode fazer isso?

**Resposta:**
Uma pasta no Git é só uma pasta do computador: só o que mudou sobe. O Git resolve o trabalho em grupo com o **GitHub Flow**:
1. O dono cria o repositório e adiciona os colegas em Settings, Collaborators.
2. Cada um clona o repositório (`git clone`).
3. Ninguém trabalha direto na `main`: cada tarefa ganha uma branch (`git checkout -b feat/lista-itens`).
4. Commits pequenos, com mensagem semântica (`feat:`, `fix:`, `docs:`, `refactor:`).
5. Sobe a branch (`git push`) e abre um **Pull Request**.
6. Outro membro revisa e faz o merge.

Partes diferentes de arquivos diferentes se juntam sem problema. O conflito só acontece quando duas pessoas editam o mesmo trecho do mesmo arquivo. O professor avalia se os três têm commits reais.

---

## 3. Regra de proteção da `main`

**Prompt:**
Como eu crio essa regra de fazer o pull request na main? Eu não consegui entender, me explique. E como eu faço isso?

**Resposta:**
A regra diz ao GitHub que ninguém altera a `main` direto: o código só entra por Pull Request. No navegador:
1. Settings do repositório, depois Rules, depois Rulesets.
2. New ruleset, New branch ruleset.
3. Ruleset Name: `main`. Enforcement status: **Active**. Bypass list: vazia, para valer também para o dono.
4. Target branches: Add target, **Include default branch**.
5. Em Branch rules: **Require a pull request before merging**, com 1 aprovação.
6. Create.

Teste: tentar editar o README direto na `main`. O GitHub deve pedir uma nova branch.

---

## 4. Login e cadastro na v1

**Prompt:**
Nas entrevistas, o maior problema foi ficar recalculando os valores. Quero definir logo as telas: tela de login, tela de cadastro e a tela de mexer normal. O que você acha?

**Resposta:**
Certo: você achou uma dor concreta (recalcular valores), e a tela principal é essencial. Incompleto: "tela de mexer normal" precisa de detalhe (que dados cada item tem, o que a tela mostra).

Sobre login e cadastro: nenhuma entrevista pediu isso. Login exige servidor, banco, senhas guardadas com segurança e cuidado com a OWASP, e isso consome semanas de um prazo curto sem resolver a dor encontrada. Recomendação: começar a v1 sem login, guardando os dados no próprio aparelho (`localStorage`). Login, banco e acesso em outro aparelho ficam para a v2.

---

## 5. Dinheiro e números decimais

**Prompt:**
O de números decimais eu já sei: o valor seria guardado em uma variável e colocado em `toFixed(2)`.

**Resposta:**
Parcialmente certo. O `toFixed(2)` serve para formatar o preço na tela, mas não resolve o erro da soma: o erro de decimais acontece na soma, antes de mostrar. Além disso, ele devolve texto (string), não número.

Pista: guardar dinheiro em **centavos**, como número inteiro (R$ 4,50 vira 450), e só formatar com vírgula na hora de mostrar. Para entender o problema, testar no console do navegador `0.1 + 0.2` e `(1.005).toFixed(2)`.

---

## 6. Tipo do item em TypeScript

**Prompt:**
Eu preciso escrever o que exatamente? Eu coloco `export type`, o nome, abro chaves, o id é string, o nome string, a quantidade number, e o valor tem que ser algo diferenciado, que é valor em centavos.

**Resposta:**
Você entendeu a ideia: faltam ajustes. O tipo descreve **um item**, então o nome deve ser `ItemCompra`, e não `ListaDeCompras`. O valor "diferenciado" é diferenciado pelo **nome** do campo (`precoUnitarioCentavos`), e o tipo continua `number`. O TypeScript não tem tipo separado para inteiro, então a quantidade ser inteira é regra do código.

Sintaxe: depois do nome do tipo vai um sinal de `=`, e dentro das chaves cada campo usa dois pontos (`nome: tipo;`). Exemplo em outro contexto:

```ts
export type Livro = {
  titulo: string;
  paginas: number;
};
```

O dado que dá para calcular a partir de outros (como o total) não costuma ser guardado, e sim calculado na hora de usar.

---

## 7. Mensagem de commit semântica

**Prompt:**
No caso, vou usar o `build`?

**Resposta:**
Não é o tipo mais adequado. O `build` serve para mudanças no sistema de build ou nas dependências. O commit cria a base inteira do projeto, e o tipo `chore` (configuração e preparação) ou `feat` (dentro da lista do PDF) combina mais. Os dois são aceitáveis, e o importante é explicar a escolha na sabatina.

---

## 8. Descrição do Pull Request e vulnerabilidade no minimatch

**Prompt:**
Foi criada a base do projeto, o ESLint configurado, onde foram encontradas falhas de segurança no minimatch (`10 moderates severity vulnerability`). Para a correção foi necessário alterar o campo overrides no package.json, para sair da faixa de vulnerabilidades, onde foi colocada a versão 11.0.5. Para conferir é preciso utilizar os seguintes comandos: `npm install`, `npm run dev`, `npm run build`. Agora está tudo certo?

**Resposta:**
Sim, agora está bom. A descrição diz o que foi criado, qual foi o problema, como foi corrigido (campo `overrides`, versão 11.0.5, para sair da faixa vulnerável) e como conferir, com `npm install` primeiro.

Nas versões anteriores, os erros eram: `npm rum` (o certo é `npm run`), `overrside` (o certo é `overrides`, que é um campo do `package.json` e não um comando) e "versão mais estável" no lugar do motivo real, que é sair da faixa vulnerável. Dica: conferir com `npm audit` e `npm run lint` depois do override.

---

## 9. PWA: instalar no celular e Play Store

**Prompt:**
E se eu quiser baixar no celular? Ele vai estar como um site, e eu quero transformar ele em um aplicativo. Como é que a gente vai fazer isso? E: eu não sei se paga para subir na Play Store.

**Resposta:**
O caminho é o **PWA**. Para o navegador oferecer "instalar", o site precisa de HTTPS (vem do deploy), de um **manifest** (nome, ícones, cores, tela cheia) e de um **service worker** (guarda os arquivos no aparelho para abrir sem internet). No Android, o menu do Chrome mostra Instalar app.

A Play Store é outra coisa: a taxa de conta é de US$ 25 (paga uma vez), mas uma conta pessoal nova precisa rodar um teste fechado com 12 testadores por 14 dias e esperar a análise do Google (cerca de 7 dias). Com a entrega em dezembro, não dá para publicar na loja a tempo, e o PDF só pede um link público com deploy.

---

## 10. Depuração do PWA (Workbox)

**Prompt:**
Colei o diagnóstico de outro assistente (ícones vazios e o Workbox com `count: 0`), depois o meu `vite.config.ts` e a saída do `npm run build`, com o aviso "One of the glob patterns doesn't match any files".

**Resposta:**
No `vite.config.ts` eu tinha colocado à mão `globDirectory`, `globPatterns` e `globIgnores` dentro de `workbox`. O plugin do Vite já faz isso sozinho, e o aviso mostrava os itens `sw.js` e `workbox-*.js` duplicados. Solução: apagar esses três itens e manter `navigateFallback`, `cleanupOutdatedCaches` e o `manifest`.

Depois, o build passou a gerar `manifest.webmanifest` e `registerSW.js`. O `0.00 KiB` do build é só um defeito de exibição e não significa arquivos vazios. O aviso restante provavelmente vem do tipo `.wasm`, que o projeto não tem. Conferência: `npm run preview` e, no Chrome (F12, aba Application), as seções Manifest e Service Workers.

---

## 11. Erro do `git pull` com mudanças locais

**Prompt:**
`error: Your local changes to the following files would be overwritten by merge: src/App.tsx`. Eu não quero subir o meu, quero apenas pegar o dele.

**Resposta:**
É uma proteção do Git: o `git pull` parou porque o `App.tsx` do seu computador tem mudanças ainda não salvas em commit, e o colega mexeu no mesmo arquivo. Como você quer só a versão dele:
1. `git restore src/App.tsx`, que descarta as mudanças locais (elas são apagadas).
2. `git pull`.

Para a próxima vez, rodar `git status` antes do `git pull`. Depois do pull, `npm install` só é necessário se o `package.json` ou o `package-lock.json` mudaram.

---

## 12. Guardar a lista no `localStorage`

**Prompt:**
Então me manda o código dele arrumado certo. (Depois colei o `App.tsx` atual, que já tinha várias listas, uma por mercado.)

**Resposta:**
O dado a guardar passou a ser a lista de listas (`ListaCompras`, com `id`, `nome` e `produtos`). O tipo vai para o `src/item.ts` e o armazenamento fica num arquivo separado, `src/armazenamento.ts`:

```ts
import type { ItemCompra, ListaCompras } from "./item";

const CHAVE_LISTAS = "lista-de-compras:listas";

function ehItemCompra(valor: unknown): valor is ItemCompra {
  if (typeof valor !== "object" || valor === null) return false;
  const item = valor as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.nome === "string" &&
    typeof item.quantidade === "number" &&
    Number.isInteger(item.quantidade) &&
    typeof item.precoUnitarioCentavos === "number" &&
    Number.isInteger(item.precoUnitarioCentavos)
  );
}

function ehListaCompras(valor: unknown): valor is ListaCompras {
  if (typeof valor !== "object" || valor === null) return false;
  const lista = valor as Record<string, unknown>;
  return (
    typeof lista.id === "string" &&
    typeof lista.nome === "string" &&
    Array.isArray(lista.produtos) &&
    lista.produtos.every(ehItemCompra)
  );
}

export function carregarListas(): ListaCompras[] {
  try {
    const textoSalvo = localStorage.getItem(CHAVE_LISTAS);
    if (textoSalvo === null) return [];

    const dados: unknown = JSON.parse(textoSalvo);
    if (!Array.isArray(dados)) return [];

    return dados.filter(ehListaCompras);
  } catch {
    return [];
  }
}

export function salvarListas(listas: ListaCompras[]): void {
  try {
    localStorage.setItem(CHAVE_LISTAS, JSON.stringify(listas));
  } catch {
    // localStorage cheio ou bloqueado: o app segue funcionando, só não salva
  }
}
```

No `App.tsx`: importar `useEffect` e as duas funções, usar `useState<ListaCompras[]>(carregarListas)` e acrescentar, antes do `return`:

```ts
useEffect(() => {
  salvarListas(listas);
}, [listas]);
```

Funções do arquivo: `ehItemCompra` e `ehListaCompras` conferem o formato do dado salvo, `carregarListas` devolve lista vazia em qualquer problema (nada salvo, texto corrompido, `localStorage` bloqueado) e `salvarListas` guarda a lista como texto. O `[listas]` no fim do `useEffect` faz ele rodar só quando as listas mudam.

