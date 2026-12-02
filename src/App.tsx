import { useState } from "react";

import { useListas } from "./useListas";

import Cabecalho from "./components/Cabecalho";
import TelaInicial from "./components/TelaInicial";
import TelaLista from "./components/TelaLista";

import "./App.css";

export default function App() {
  const { listas, criarLista, removerLista, salvarProduto, removerProduto } =
    useListas();

  const [listaSelecionada, setListaSelecionada] = useState<string | null>(
    null
  );
  const [modoEdicao, setModoEdicao] = useState(false);

  const listaAtual = listas.find((lista) => lista.id === listaSelecionada);

  function voltarInicio() {
    setListaSelecionada(null);
  }

  function pedirNovaLista(nomeSugerido = "") {
    const pergunta = nomeSugerido
      ? "Nome da lista:"
      : "Qual é o nome do mercado?";

    const nome = window.prompt(pergunta, nomeSugerido)?.trim();

    if (!nome) return;

    setListaSelecionada(criarLista(nome));
  }

  function excluirLista(id: string) {
    if (!window.confirm("Deseja realmente excluir esta lista?")) return;

    removerLista(id);

    if (listaSelecionada === id) {
      voltarInicio();
    }
  }

  return (
    <main className="app">
      <Cabecalho
        listaAtual={listaAtual}
        modoEdicao={modoEdicao}
        onVoltar={voltarInicio}
        onAlternarEdicao={() => setModoEdicao((atual) => !atual)}
      />

      {listaAtual ? (
        <TelaLista
          key={listaAtual.id}
          lista={listaAtual}
          onSalvarProduto={(dados, produtoId) =>
            salvarProduto(listaAtual.id, dados, produtoId)
          }
          onRemoverProduto={(produtoId) =>
            removerProduto(listaAtual.id, produtoId)
          }
        />
      ) : (
        <TelaInicial
          listas={listas}
          modoEdicao={modoEdicao}
          onAbrir={setListaSelecionada}
          onExcluir={excluirLista}
          onCriar={pedirNovaLista}
        />
      )}
    </main>
  );
}
