import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAutenticacao } from '../hooks/useAutenticacao.js'
import { useCarrinho } from '../hooks/useCarrinho.js'
import { useTema } from '../hooks/useTema.js'

export default function Layout() {
  const { usuario, carregando, estaAutenticado, ehAdministrador, sair } = useAutenticacao()
  const { quantidadeTotal } = useCarrinho()
  const { ehEscuro, alternarTema } = useTema()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuAberto, setMenuAberto] = useState(false)

  const ehCliente = estaAutenticado && !ehAdministrador
  const ehRotaAdmin = location.pathname.startsWith('/admin')

  function fecharMenuMovel() {
    setMenuAberto(false)
  }

  async function encerrarSessao() {
    fecharMenuMovel()
    try {
      await sair()
    } catch (erro) {
      console.error('Não foi possível encerrar a sessão.', erro)
    }
    navigate('/')
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-light sticky-top rg-navbar" aria-label="Navegação principal">
        <div className="container">
          <NavLink className="navbar-brand" to="/" onClick={fecharMenuMovel}>
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect x="2" y="3" width="24" height="22" rx="3" fill="#d4d2d8" stroke="#1f1d24" strokeWidth="1.5" />
              <rect x="5" y="6" width="18" height="3" rx="1" fill="#1f1d24" />
              <rect x="5" y="11" width="18" height="10" rx="1.5" fill="#f6f4ee" stroke="#1f1d24" strokeWidth="1" />
              <rect x="16" y="15" width="5" height="4" rx="1" fill="#e85d1a" />
            </svg>
            <span>RETROGAMES</span>
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="menuPrincipal"
            aria-expanded={menuAberto}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuAberto(aberto => !aberto)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={'collapse navbar-collapse' + (menuAberto ? ' show' : '')} id="menuPrincipal">
            <div className="navbar-nav align-items-lg-center">
              <NavLink className="nav-link" to="/" onClick={fecharMenuMovel}>Catálogo</NavLink>
              {!carregando && ehCliente && (
                <>
                  <NavLink className="nav-link" to="/carrinho" onClick={fecharMenuMovel}>
                    Carrinho <span className="rg-contador" aria-live="polite">{quantidadeTotal}</span>
                  </NavLink>
                  <NavLink className="nav-link" to="/meus-pedidos" onClick={fecharMenuMovel}>Meus pedidos</NavLink>
                </>
              )}
              {!carregando && ehAdministrador && (
                <div className="nav-item dropdown">
                  <button
                    type="button"
                    className={'nav-link dropdown-toggle bg-transparent border-0' + (ehRotaAdmin ? ' active' : '')}
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Administração
                  </button>
                  <ul className="dropdown-menu rg-dropdown">
                    <li><NavLink className="dropdown-item" to="/admin/jogos" onClick={fecharMenuMovel}>Jogos</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/admin/plataformas" onClick={fecharMenuMovel}>Plataformas</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/admin/generos" onClick={fecharMenuMovel}>Gêneros</NavLink></li>
                    <li><NavLink className="dropdown-item" to="/admin/pedidos" onClick={fecharMenuMovel}>Pedidos</NavLink></li>
                  </ul>
                </div>
              )}
            </div>
            {/* Enquanto a sessão é consultada, não se sabe se mostra Entrar ou Sair. */}
            <div className="navbar-nav ms-lg-auto align-items-lg-center gap-2">
              {!carregando && (
                estaAutenticado ? (
                  <>
                    <span className="navbar-text text-truncate me-lg-1"
                      style={{ maxWidth: '15rem' }} title={usuario.nome}>
                      Olá, {usuario.nome}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rg-btn-tema my-2 my-lg-0 align-self-start align-self-lg-auto"
                      onClick={alternarTema}
                      aria-label={ehEscuro ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
                      title={ehEscuro ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
                    >
                      {ehEscuro ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      )}
                    </button>
                    <button type="button"
                      className="btn btn-outline-secondary btn-sm my-2 my-lg-0 align-self-start align-self-lg-auto"
                      onClick={encerrarSessao}>Sair</button>
                  </>
                ) : (
                  <>
                    <NavLink className="nav-link" to="/login" onClick={fecharMenuMovel}>Entrar</NavLink>
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm rg-btn-tema my-2 my-lg-0 align-self-start align-self-lg-auto"
                      onClick={alternarTema}
                      aria-label={ehEscuro ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
                      title={ehEscuro ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
                    >
                      {ehEscuro ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      )}
                    </button>
                  </>
                )
              )}
            </div>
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
