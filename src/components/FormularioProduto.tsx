import { useState } from "react";
import type { FormEvent } from "react";

import type { ItemCompra } from "../item";
import type { DadosProduto } from "../useListas";

type Props = {
  produtoEditado: ItemCompra | null;
  onSalvar: (dados: DadosProduto) => void;
  onCancelar: () => void;
};

export default function FormularioProduto({
  produtoEditado,
  onSalvar,
  onCancelar,
}: Props) {
  const editando = produtoEditado !== null;

  const [nome, setNome] = useState(produtoEditado?.nome ?? "");
  const [preco, setPreco] = useState(
    produtoEditado
      ? (produtoEditado.precoUnitarioCentavos / 100).toFixed(2)
      : ""
  );
  const [quantidade, setQuantidade] = useState(
    produtoEditado ? String(produtoEditado.quantidade) : ""
  );

  function limpar() {
    setNome("");
    setPreco("");
    setQuantidade("");
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const nomeLimpo = nome.trim();
    const valor = Number(preco);
    const qtd = Number(quantidade);

    if (
      nomeLimpo === "" ||
      preco.trim() === "" ||
      quantidade.trim() === "" ||
      !Number.isFinite(valor) ||
      !Number.isInteger(qtd) ||
      valor <= 0 ||
      qtd <= 0
    ) {
      alert("Preencha todos os campos corretamente.");
      return;
    }

    onSalvar({
      nome: nomeLimpo,
      quantidade: qtd,
      precoUnitarioCentavos: Math.round(valor * 100),
    });

    limpar();
  }

  return (
    <form className="product-form" onSubmit={enviar}>
      <h2>{editando ? "Editar produto" : "Adicionar produto"}</h2>

      <label htmlFor="nome">Nome do produto</label>

      <input
        id="nome"
        type="text"
        placeholder="Ex.: Arroz"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
      />

      <div className="form-row">
        <div>
          <label htmlFor="preco">Preço unitário</label>

          <input
            id="preco"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0,00"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="quantidade">Quantidade</label>

          <input
            id="quantidade"
            type="number"
            min="1"
            step="1"
            placeholder="1"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            required
          />
        </div>
      </div>

      <button className="add-product-button" type="submit">
        {editando ? "Salvar alterações" : "+ Adicionar produto"}
      </button>

      {editando && (
        <button className="cancel-button" type="button" onClick={onCancelar}>
          Cancelar edição
        </button>
      )}
    </form>
  );
}
