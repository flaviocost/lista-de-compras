import type { ItemCompra } from "./item";

export function formatarDinheiro(centavos: number) {
  return (centavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function calcularTotalCentavos(produtos: ItemCompra[]) {
  return produtos.reduce(
    (total, produto) =>
      total + produto.precoUnitarioCentavos * produto.quantidade,
    0
  );
}
