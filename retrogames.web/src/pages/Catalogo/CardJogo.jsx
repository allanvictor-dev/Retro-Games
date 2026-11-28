import { Link } from 'react-router-dom'
import { formatarPreco } from '../../lib/formato.js'

export default function CardJogo({ jogo }) {
  return (
    <article className="rg-jogo">
      <div className="rg-cartucho">
        <div className="rg-cartucho-casca" aria-hidden="true" />
        <div className="rg-cartucho-rotulo">
          <p className="rg-cartucho-plataforma">{jogo.nomePlataforma}</p>
          <h2 className="rg-cartucho-nome">
            <Link className="stretched-link" to={`/jogos/${jogo.id}`}>
              {jogo.nome}
            </Link>
          </h2>
          <p className="rg-cartucho-meta">
            {jogo.anoLancamento} · {jogo.descricaoCondicao}
          </p>
        </div>
        {jogo.estoque <= 0 && <p className="rg-carimbo">Esgotado</p>}
        <p className="rg-etiqueta">{formatarPreco(jogo.preco)}</p>
      </div>
      <p className="rg-jogo-generos">{jogo.generos.join(' · ')}</p>
    </article>
  )
}
