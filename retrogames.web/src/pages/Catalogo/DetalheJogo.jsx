import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { jogoApi } from '../../api/servicos.js'
import { obterMensagemErro } from '../../api/erros.js'
import { obterArteJogo, obterFormatoConsole } from '../../lib/artes.js'
import { formatarPreco } from '../../lib/formato.js'
import { Carregando, MensagemErro } from '../../components/MensagensEstado.jsx'
import { useAutenticacao } from '../../hooks/useAutenticacao.js'
import { useCarrinho } from '../../hooks/useCarrinho.js'
import { QUANTIDADE_MAXIMA } from '../../lib/carrinho.js'

export default function DetalheJogo() {
  const { id } = useParams()
  const location = useLocation()
  const { estaAutenticado, carregando: carregandoSessao } = useAutenticacao()
  const { itens, adicionar } = useCarrinho()
  const [jogo, setJogo] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)
  const cartuchoRef = useRef(null)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')
    jogoApi.buscarPorId(id)
      .then(dados => { if (ativo) setJogo(dados) })
      .catch(erro => { if (ativo) setErro(obterMensagemErro(erro)) })
      .finally(() => { if (ativo) setCarregando(false) })
    return () => { ativo = false }
  }, [id, tentativa])

  function inclinarCartucho(evento) {
    const el = cartuchoRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const retangulo = el.getBoundingClientRect()
    const x = (evento.clientX - retangulo.left) / retangulo.width - 0.5
    const y = (evento.clientY - retangulo.top) / retangulo.height - 0.5
    el.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`
  }

  function resetarCartucho() {
    if (cartuchoRef.current) cartuchoRef.current.style.transform = ''
  }

  const quantidade = itens.find(item => item.idJogo === jogo?.id)?.quantidade || 0
  const esgotado = jogo && (!(jogo.estoque > 0) || jogo.ativo === false)

  return (
    <>
      <Link to="/" className="btn btn-outline-secondary mb-4">Voltar ao catálogo</Link>
      {carregando ? <Carregando /> : erro ? (
        <MensagemErro mensagem={erro} tentarNovamente={() => setTentativa(valor => valor + 1)} />
      ) : jogo && (
        <article className="row g-4 g-lg-5 align-items-start">
          <div className="col-12 col-md-5 rg-detalhe-palco">
            <div className="rg-detalhe-estante">
              <div
                ref={cartuchoRef}
                className={`rg-cartucho rg-cartucho-detalhe rg-console-${obterFormatoConsole(jogo.nomePlataforma)}`}
                onMouseMove={inclinarCartucho}
                onMouseLeave={resetarCartucho}
              >
                <div className="rg-label-janela">
                  <img
                    src={obterArteJogo(jogo)}
                    alt={`Arte de capa do jogo ${jogo.nome}`}
                    className="rg-label-img"
                  />
                  {esgotado && <p className="rg-carimbo">Esgotado</p>}
                </div>
                {obterFormatoConsole(jogo.nomePlataforma) === 'snes' && (
                  <div className="rg-cartucho-sulco" aria-hidden="true" />
                )}
              </div>

              <div className="rg-prateleira-tabua">
                <div className="rg-plaquinha">
                  <span className="rg-console-badge">{jogo.nomePlataforma}</span>
                  <div className="d-flex justify-content-between align-items-center rg-mono small">
                    <span>REF #{String(jogo.id).padStart(3, '0')}</span>
                    <span>{jogo.anoLancamento}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-7">
            <h1 className="mb-2">{jogo.nome}</h1>
            <p className="text-body-secondary fw-semibold mb-3">
              {jogo.nomePlataforma} · {jogo.anoLancamento}
            </p>
            <p className="rg-etiqueta rg-etiqueta-grande mb-4">
              <span className="visually-hidden">Preço: </span>{formatarPreco(jogo.preco)}
            </p>

            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              {!carregandoSessao && !estaAutenticado && !esgotado ? (
                <Link className="btn btn-primary btn-lg" to="/login" state={{ de: location.pathname }}>
                  Entrar para adicionar ao carrinho
                </Link>
              ) : (
                <button type="button" className="btn btn-primary btn-lg"
                  disabled={carregandoSessao || esgotado || quantidade >= QUANTIDADE_MAXIMA}
                  onClick={() => adicionar(jogo)}>
                  {esgotado ? 'Esgotado' : quantidade >= QUANTIDADE_MAXIMA ? 'Limite de 10 unidades' : 'Adicionar ao carrinho'}
                </button>
              )}
              <span className="rg-mono small fw-bold" aria-live="polite">
                No carrinho: {quantidade}
              </span>
              {estaAutenticado && quantidade > 0 && (
                <Link className="btn btn-outline-secondary btn-sm" to="/carrinho">
                  Ver carrinho
                </Link>
              )}
            </div>

            <dl className="row rg-painel rg-ficha mx-0 mb-4 gy-2">
              <dt className="col-5 col-sm-4">Condição</dt>
              <dd className="col-7 col-sm-8 mb-0">{jogo.descricaoCondicao}</dd>
              <dt className="col-5 col-sm-4">Estoque</dt>
              <dd className={`col-7 col-sm-8 mb-0 ${jogo.estoque > 0 ? 'text-success-emphasis' : 'text-danger-emphasis'}`}>
                {jogo.estoque > 0 ? `${jogo.estoque} em estoque` : 'Sem estoque'}
              </dd>
              <dt className="col-5 col-sm-4">Gêneros</dt>
              <dd className="col-7 col-sm-8 mb-0">{jogo.generos.map(genero => genero.nome).join(', ')}</dd>
            </dl>

            <p className="rg-descricao mb-0">
              {jogo.descricao || 'Sem descrição cadastrada para este título.'}
            </p>
          </div>
        </article>
      )}
    </>
  )
}
