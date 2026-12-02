import type { ListaCompras } from "../item";

type Props = {
  listaAtual?: ListaCompras;
  modoEdicao: boolean;
  onVoltar: () => void;
  onAlternarEdicao: () => void;
};

export default function Cabecalho({
  listaAtual,
  modoEdicao,
  onVoltar,
  onAlternarEdicao,
}: Props) {
  return (
    <header className="topbar">
      {listaAtual ? (
        <>
          <button className="back-button" onClick={onVoltar} type="button">
            ‹
          </button>

          <h1>{listaAtual.nome}</h1>

          <span className="header-count">
            {listaAtual.produtos.length} itens
          </span>
        </>
      ) : (
        <>
          <h1>Minhas listas</h1>

          <button
            className="edit-button"
            onClick={onAlternarEdicao}
            type="button"
          >
            {modoEdicao ? "CONCLUÍDO" : "EDITAR"}
          </button>
        </>
      )}
    </header>
  );
}
