import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { jogoApi, plataformaApi, generoApi } from '../../api/servicos.js'
import { obterMensagemErro } from '../../api/erros.js'
import { Carregando, MensagemErro, EstadoVazio } from '../../components/MensagensEstado.jsx'
import CardJogo from './CardJogo.jsx'
import Paginacao from '../../components/Paginacao.jsx'

export default function Catalogo() {
  const [parametros, setParametros] = useSearchParams()
  const busca = parametros.get('busca') || ''
  const idPlataforma = parametros.get('idPlataforma') || ''
  const idGenero = parametros.get('idGenero') || ''
  const numeroPagina = Number(parametros.get('pagina'))
  const pagina = Number.isSafeInteger(numeroPagina) && numeroPagina > 0 ? numeroPagina : 1
  const [opcoes, setOpcoes] = useState({ plataformas: [], generos: [] })
  const [resultado, setResultado] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [erroOpcoes, setErroOpcoes] = useState('')
  const [tentativa, setTentativa] = useState(0)
  const [tentativaOpcoes, setTentativaOpcoes] = useState(0)

  useEffect(() => {
    let ativo = true
    Promise.all([plataformaApi.listar(), generoApi.listar()])
      .then(([plataformas, generos]) => {
        if (ativo) {
          setOpcoes({ plataformas, generos })
          setErroOpcoes('')
        }
      })
      .catch(erro => { if (ativo) setErroOpcoes(obterMensagemErro(erro)) })
    return () => { ativo = false }
  }, [tentativaOpcoes])

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')
    jogoApi.listar({
      busca: busca || undefined,
      idPlataforma: idPlataforma || undefined,
      idGenero: idGenero || undefined,
      pagina,
      tamanhoPagina: 12,
    })
      .then(dados => { if (ativo) setResultado(dados) })
      .catch(erro => { if (ativo) setErro(obterMensagemErro(erro)) })
      .finally(() => { if (ativo) setCarregando(false) })
    return () => { ativo = false }
  }, [busca, idPlataforma, idGenero, pagina, tentativa])

  function alterarFiltro(nome, valor) {
    const novos = new URLSearchParams(parametros)
    if (valor) novos.set(nome, valor)
    else novos.delete(nome)
    novos.delete('pagina')
    setParametros(novos)
  }

  function alterarPagina(numero) {
    const novos = new URLSearchParams(parametros)
    if (numero > 1) novos.set('pagina', String(numero))
    else novos.delete('pagina')
    setParametros(novos)
  }

  const temFiltro = Boolean(busca || idPlataforma || idGenero)

  return (
    <>
      <section className="rg-hero-a mb-4">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-6">
            <h1 className="rg-hero-a-titulo mb-3">Acervo de cartuchos clássicos</h1>
            <p className="rg-hero-a-sub mb-4">
              Edições originais testadas, rótulos preservados e entrega para colecionadores.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-3">
              <a href="#catalogo-filtros" className="btn btn-primary text-uppercase px-4 py-2">
                Explorar acervo
              </a>
              {resultado && (
                <span className="rg-mono small fw-bold text-body-secondary" aria-live="polite">
                  {resultado.totalItens} {resultado.totalItens === 1 ? 'título' : 'títulos'}
                </span>
              )}
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="rg-hero-a-foto">
              <img
                src="/artes/hero-vitrine.jpg"
                alt="Monitor CRT clássico ao lado de cartuchos retrô"
              />
            </div>
          </div>
        </div>
      </section>

      <div id="catalogo-filtros" className="mb-4">
        <div className="rg-filtros-segmentados">
          <form className="rg-filtro-celula" onSubmit={evento => {
            evento.preventDefault()
            alterarFiltro('busca', new FormData(evento.currentTarget).get('busca').trim())
          }}>
            <label htmlFor="busca" className="visually-hidden">Buscar por nome</label>
            <input key={busca} id="busca" name="busca" className="form-control flex-grow-1"
              defaultValue={busca} placeholder="Buscar jogo..." />
            <button className="rg-filtro-btn" type="submit">Buscar</button>
          </form>
          <div className="rg-filtro-celula">
            <label htmlFor="plataforma" className="visually-hidden">Plataforma</label>
            <select id="plataforma" className="form-select" value={idPlataforma} onChange={evento => alterarFiltro('idPlataforma', evento.target.value)}>
              <option value="">Plataforma: Todas</option>
              {opcoes.plataformas.map(plataforma => <option key={plataforma.id} value={plataforma.id}>{plataforma.nome}</option>)}
            </select>
          </div>
          <div className="rg-filtro-celula">
            <label htmlFor="genero" className="visually-hidden">Gênero</label>
            <select id="genero" className="form-select" value={idGenero} onChange={evento => alterarFiltro('idGenero', evento.target.value)}>
              <option value="">Gênero: Todos</option>
              {opcoes.generos.map(genero => <option key={genero.id} value={genero.id}>{genero.nome}</option>)}
            </select>
          </div>
        </div>
        {temFiltro && (
          <div className="mt-2">
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setParametros({})}>
              Limpar filtros
            </button>
          </div>
        )}
      </div>
      {erroOpcoes && <MensagemErro mensagem={erroOpcoes} tentarNovamente={() => setTentativaOpcoes(valor => valor + 1)} />}
      {carregando ? <Carregando /> : erro ? (
        <MensagemErro mensagem={erro} tentarNovamente={() => setTentativa(valor => valor + 1)} />
      ) : resultado && (
        <>
          {resultado.itens.length === 0 ? <EstadoVazio /> : (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 rg-prateleira">
              {resultado.itens.map(jogo => <div className="col" key={jogo.id}><CardJogo jogo={jogo} /></div>)}
            </div>
          )}
          <Paginacao pagina={pagina} totalPaginas={resultado.totalPaginas} alterarPagina={alterarPagina} />
        </>
      )}
    </>
  )
}
