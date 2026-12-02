import type { ListaCompras } from "../item";

const EMOJIS_CARTAO = ["🥕", "☕", "🥬"];

const RECOMENDACOES = [
  { classe: "party", titulo: "Sua próxima festa", emoji: "🎉", nome: "Festa" },
  {
    classe: "holiday",
    titulo: "Sua casa de férias",
    emoji: "🏖️",
    nome: "Casa de férias",
  },
  {
    classe: "drugstore",
    titulo: "Para a farmácia",
    emoji: "💊",
    nome: "Farmácia",
  },
];

type Props = {
  listas: ListaCompras[];
  modoEdicao: boolean;
  onAbrir: (id: string) => void;
  onExcluir: (id: string) => void;
  onCriar: (nomeSugerido?: string) => void;
};

export default function TelaInicial({
  listas,
  modoEdicao,
  onAbrir,
  onExcluir,
  onCriar,
}: Props) {
  return (
    <section className="home-screen">
      <div className="lists-container">
        {listas.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">🛒</span>
            <h2>Suas compras começam aqui</h2>
            <p>Crie sua primeira lista para organizar suas compras.</p>
          </div>
        )}

        {listas.map((lista, index) => (
          <article
            className={`list-card card-${index % 3}`}
            key={lista.id}
          >
            <div className="card-decoration">
              {EMOJIS_CARTAO[index % EMOJIS_CARTAO.length]}
            </div>

            <div className="card-content">
              <h2>{lista.nome}</h2>

              {lista.produtos.length > 0 && (
                <span className="item-badge">
                  {lista.produtos.length}{" "}
                  {lista.produtos.length === 1 ? "item" : "itens"}
                </span>
              )}

              <div className="card-footer">
                <span className="profile-icon">👤</span>
                <span className="shared-icon">+</span>
              </div>
            </div>

            <button
              className="open-list-button"
              onClick={() => onAbrir(lista.id)}
              type="button"
              aria-label={`Abrir lista ${lista.nome}`}
            >
              ›
            </button>

            {modoEdicao && (
              <button
                className="delete-list-button"
                onClick={() => onExcluir(lista.id)}
                type="button"
              >
                Excluir
              </button>
            )}
          </article>
        ))}
      </div>

      <button
        className="create-list-button"
        onClick={() => onCriar()}
        type="button"
      >
        <span className="plus-icon">+</span>
        Criar lista
      </button>

      <section className="recommendations">
        <h2>Recomendações de listas</h2>

        <div className="recommendation-container">
          {RECOMENDACOES.map((recomendacao) => (
            <button
              key={recomendacao.classe}
              className={`recommendation-card ${recomendacao.classe}`}
              onClick={() => onCriar(recomendacao.nome)}
              type="button"
            >
              <span>{recomendacao.titulo}</span>
              <span className="recommendation-emoji">
                {recomendacao.emoji}
              </span>
            </button>
          ))}
        </div>
      </section>
    </section>
  );
}
