import { useState } from "react";

import type { ListaCompras } from "../item";
import type { DadosProduto } from "../useListas";

import { calcularTotalCentavos, formatarDinheiro } from "../formatadores";

import CartaoProduto from "./CartaoProduto";
import FormularioProduto from "./FormularioProduto";

type Props = {
  lista: ListaCompras;
  onSalvarProduto: (dados: DadosProduto, produtoId: string | null) => void;
  onRemoverProduto: (produtoId: string) => void;
};

export default function TelaLista({
  lista,
  onSalvarProduto,
  onRemoverProduto,
}: Props) {
  const [idEditado, setIdEditado] = useState<string | null>(null);

  const produtoEditado =
    lista.produtos.find((produto) => produto.id === idEditado) ?? null;

  const total = formatarDinheiro(calcularTotalCentavos(lista.produtos));

  function salvar(dados: DadosProduto) {
    onSalvarProduto(dados, idEditado);
    setIdEditado(null);
  }

  function remover(id: string) {
    if (!window.confirm("Deseja remover este produto?")) return;

    onRemoverProduto(id);
  }

  return (
    <section className="shopping-screen">
      <div className="shopping-summary">
        <span>Valor total da compra</span>
        <strong>{total}</strong>
      </div>

      <FormularioProduto
        key={produtoEditado?.id ?? "novo"}
        produtoEditado={produtoEditado}
        onSalvar={salvar}
        onCancelar={() => setIdEditado(null)}
      />

      <div className="products-section">
        <h2>Produtos da lista</h2>

        {lista.produtos.length === 0 ? (
          <div className="empty-products">
            <span>🛍️</span>
            <p>Nenhum produto adicionado ainda.</p>
          </div>
        ) : (
          <div className="product-list">
            {lista.produtos.map((produto) => (
              <CartaoProduto
                key={produto.id}
                produto={produto}
                onEditar={(p) => setIdEditado(p.id)}
                onRemover={remover}
              />
            ))}
          </div>
        )}
      </div>

      <div className="bottom-total">
        <span>Total da compra</span>
        <strong>{total}</strong>
      </div>
    </section>
  );
}
