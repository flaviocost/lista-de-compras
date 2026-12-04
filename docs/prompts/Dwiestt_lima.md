Atue como desenvolvedor front-end. Crie um aplicativo web de lista de compras usando React.

Funcionalidades:
1. O usuário pode criar várias listas de compras, cada uma com um nome.
2. Cada lista contém produtos com: nome, quantidade e preço unitário.
3. O usuário pode adicionar produtos, editar a quantidade de um produto e remover produtos.
4. O app calcula e mostra o total de cada lista.
5. Os dados devem ser salvos no localStorage e carregados ao abrir o app.

Regras técnicas:
- Guarde os preços em centavos (número inteiro) e exiba em reais, com 2 casas decimais.
- Ao carregar do localStorage, valide o formato dos dados e ignore o que for inválido.
- Use tipos TypeScript para os dados (ItemCompra e ListaCompras).
- Organize o código assim:
  - src/item.ts: tipos
  - src/armazenamento.ts: funções carregarListas e salvarListas
  - src/App.tsx: interface e lógica principal

Interface e acessibilidade:
- Mostre as listas em cards, alternando entre 3 estilos de cor.
- Use aria-label nos botões de ação.
- Interface em português do Brasil.

- 
