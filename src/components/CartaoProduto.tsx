import type { ItemCompra } from "../item";

import { formatarDinheiro } from "../formatadores";

type Props = {
  produto: ItemCompra;
  onEditar: (produto: ItemCompra) => void;
  onRemover: (id: string) => void;
};

export default function CartaoProduto({ produto, onEditar, onRemover }: Props) {
  return (
    <article className="product-card">
      <div className="product-info">
        <strong>{produto.nome}</strong>

        <span>
          {produto.quantidade} x{" "}
          {formatarDinheiro(produto.precoUnitarioCentavos)}
        </span>

        <b>
          {formatarDinheiro(produto.precoUnitarioCentavos * produto.quantidade)}
        </b>
      </div>

      <div className="product-actions">
        <button
          onClick={() => onEditar(produto)}
          type="button"
          aria-label="Editar produto"
        >
          ✎
        </button>

        <button
          onClick={() => onRemover(produto.id)}
          type="button"
          aria-label="Remover produto"
        >
          ×
        </button>
      </div>
    </article>
  );
}
