import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAutenticacao } from '../hooks/useAutenticacao.js'

import { useCarrinho } from '../hooks/useCarrinho.js'

export default function Layout() {
  const { usuario, carregando, estaAutenticado, ehAdministrador, sair } = useAutenticacao()
  const navigate = useNavigate()
  const { quantidadeTotal } = useCarrinho()

  async function encerrarSessao() {
    try {
      await sair()
    } catch (erro) {
      console.error('Não foi possível encerrar a sessão.', erro)
    }
    navigate('/')
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-light sticky-top rg-navbar">
        <div className="container">
          <NavLink className="navbar-brand" to="/">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect x="2" y="3" width="24" height="22" rx="3" fill="#d4d2d8" stroke="#1f1d24" strokeWidth="1.5" />
              <rect x="5" y="6" width="18" height="3" rx="1" fill="#1f1d24" />
              <rect x="5" y="11" width="18" height="10" rx="1.5" fill="#f6f4ee" stroke="#1f1d24" strokeWidth="1" />
              <rect x="16" y="15" width="5" height="4" rx="1" fill="#e85d1a" />
            </svg>
            <span>RETROGAMES</span>
          </NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#menuPrincipal" aria-controls="menuPrincipal"
            aria-expanded="false" aria-label="Abrir menu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menuPrincipal">
            <div className="navbar-nav">
              <NavLink className="nav-link" to="/">Catálogo</NavLink>
              <NavLink className="nav-link" to="/carrinho">
                Carrinho <span className="rg-contador" aria-live="polite">{quantidadeTotal}</span>
              </NavLink>
              {estaAutenticado && !ehAdministrador && (
                <NavLink className="nav-link" to="/meus-pedidos">Meus pedidos</NavLink>
              )}
              {ehAdministrador && (
                <>
                  <NavLink className="nav-link" to="/admin/jogos">Administração</NavLink>
                  <NavLink className="nav-link" to="/admin/plataformas">Plataformas</NavLink>
                  <NavLink className="nav-link" to="/admin/generos">Gêneros</NavLink>
                  <NavLink className="nav-link" to="/admin/pedidos">Pedidos</NavLink>
                </>
              )}
            </div>
            {/* Enquanto a sessão é consultada, não se sabe se mostra Entrar ou Sair. */}
            {!carregando && (
              <div className="navbar-nav ms-lg-auto align-items-lg-center">
                {estaAutenticado ? (
                  <>
                    <span className="navbar-text text-white text-truncate me-lg-3"
                      style={{ maxWidth: '15rem' }} title={usuario.nome}>{usuario.nome}</span>
                    <button type="button"
                      className="btn btn-outline-secondary btn-sm my-2 my-lg-0 align-self-start align-self-lg-auto"
                      onClick={encerrarSessao}>Sair</button>
                  </>
                ) : (
                  <NavLink className="nav-link" to="/login">Entrar</NavLink>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="rg-footer text-center py-3">
        <div className="container small">RetroGames | Loja de jogos retrô</div>
      </footer>
    </div>
  )
}
