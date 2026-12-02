import { useEffect, useState } from "react";

import type { ListaCompras } from "./item";

import { carregarListas, salvarListas } from "./armazenamento";

export type DadosProduto = {
  nome: string;
  quantidade: number;
  precoUnitarioCentavos: number;
};

export function useListas() {
  const [listas, setListas] = useState<ListaCompras[]>(() =>
    carregarListas()
  );

  useEffect(() => {
    salvarListas(listas);
  }, [listas]);

  function atualizarLista(
    id: string,
    atualizar: (lista: ListaCompras) => ListaCompras
  ) {
    setListas((atuais) =>
      atuais.map((lista) => (lista.id === id ? atualizar(lista) : lista))
    );
  }

  // Cria a lista e devolve o id dela
  function criarLista(nome: string) {
    const novaLista: ListaCompras = {
      id: crypto.randomUUID(),
      nome,
      produtos: [],
    };

    setListas((atuais) => [...atuais, novaLista]);

    return novaLista.id;
  }

  function removerLista(id: string) {
    setListas((atuais) => atuais.filter((lista) => lista.id !== id));
  }

  // Sem produtoId cria um produto novo; com produtoId atualiza o existente
  function salvarProduto(
    listaId: string,
    dados: DadosProduto,
    produtoId: string | null = null
  ) {
    atualizarLista(listaId, (lista) => ({
      ...lista,
      produtos:
        produtoId === null
          ? [...lista.produtos, { id: crypto.randomUUID(), ...dados }]
          : lista.produtos.map((produto) =>
              produto.id === produtoId ? { ...produto, ...dados } : produto
            ),
    }));
  }

  function removerProduto(listaId: string, produtoId: string) {
    atualizarLista(listaId, (lista) => ({
      ...lista,
      produtos: lista.produtos.filter((produto) => produto.id !== produtoId),
    }));
  }

  return {
    listas,
    criarLista,
    removerLista,
    salvarProduto,
    removerProduto,
  };
}
