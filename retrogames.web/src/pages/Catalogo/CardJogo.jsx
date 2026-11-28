import { Link } from 'react-router-dom'
import { obterArteJogo, obterFormatoConsole } from '../../lib/artes.js'
import { formatarPreco } from '../../lib/formato.js'

export default function CardJogo({ jogo }) {
  const capa = obterArteJogo(jogo)
  const formato = obterFormatoConsole(jogo.nomePlataforma)

  return (
    <article className="rg-slot">
      <div className={`rg-cartucho rg-console-${formato}`}>
        <p className="rg-etiqueta">{formatarPreco(jogo.preco)}</p>
        <div className="rg-label-janela">
          <img
            src={capa}
            alt={`Arte de capa do jogo ${jogo.nome}`}
            className="rg-label-img"
          />
          {jogo.estoque <= 0 && <p className="rg-carimbo">Esgotado</p>}
        </div>
        {formato === 'snes' && <div className="rg-cartucho-sulco" aria-hidden="true" />}
      </div>

      <div className="rg-prateleira-tabua d-flex flex-column flex-grow-1">
        <div className="rg-plaquinha">
          <span className="rg-console-badge">{jogo.nomePlataforma}</span>
          <h2 className="rg-plaquinha-titulo">
            <Link className="stretched-link" to={`/jogos/${jogo.id}`}>
              {jogo.nome}
            </Link>
          </h2>
          <p className="rg-plaquinha-meta mb-0">
            {jogo.anoLancamento} · {jogo.descricaoCondicao} · {jogo.generos.join(', ')}
          </p>
        </div>
      </div>
    </article>
  )
}
