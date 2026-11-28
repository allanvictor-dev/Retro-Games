import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAutenticacao } from '../hooks/useAutenticacao.js'
import { Carregando, MensagemErro } from './MensagensEstado.jsx'

export default function RotaProtegida({ somenteAdministrador = true }) {
  const { carregando, estaAutenticado, ehAdministrador } = useAutenticacao()
  const location = useLocation()

  if (carregando) return <Carregando />
  if (!estaAutenticado) {
    return <Navigate to="/login" state={{ de: location.pathname + location.search + location.hash }} replace />
  }
  if (somenteAdministrador && !ehAdministrador) {
    return (
      <>
        <MensagemErro mensagem="Acesso restrito a administradores." />
        <Link to="/" className="btn btn-outline-secondary">Voltar ao catálogo</Link>
      </>
    )
  }

  return <Outlet />
}
