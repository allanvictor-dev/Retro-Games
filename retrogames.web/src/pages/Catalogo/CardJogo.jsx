import { Link } from 'react-router-dom'
import { obterArteJogo } from '../../lib/artes.js'
import { formatarPreco } from '../../lib/formato.js'

export default function CardJogo({ jogo }) {
  const capa = obterArteJogo(jogo)

  return (
    <article className="rg-card-jogo">
      <div className="rg-capa-moldura rg-capa-crt">
        <img
          src={capa}
          alt={`Arte de capa do jogo ${jogo.nome}`}
          className="rg-capa-img"
        />
        {jogo.estoque <= 0 && <p className="rg-carimbo">Esgotado</p>}
      </div>
      <div className="rg-card-corpo">
        <div className="rg-card-topo">
          <span className="rg-plataforma-tag">{jogo.nomePlataforma}</span>
          <span className="rg-ano-condicao rg-mono">
            {jogo.anoLancamento} · {jogo.descricaoCondicao}
          </span>
        </div>
        <h2 className="rg-card-titulo">
          <Link className="stretched-link" to={`/jogos/${jogo.id}`}>
            {jogo.nome}
          </Link>
        </h2>
        <div className="rg-card-rodape">
          <p className="rg-card-generos">{jogo.generos.join(' · ')}</p>
          <p className="rg-etiqueta">{formatarPreco(jogo.preco)}</p>
        </div>
      </div>
    </article>
  )
}
