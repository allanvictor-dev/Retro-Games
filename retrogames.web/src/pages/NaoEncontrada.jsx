import { Link } from 'react-router-dom'
import { EstadoVazio } from '../components/MensagensEstado.jsx'

export default function NaoEncontrada() {
  return (
    <div className="py-4 text-center">
      <h1 className="mb-3">Página não encontrada</h1>
      <EstadoVazio mensagem="O endereço informado não existe ou foi movido." />
      <Link to="/" className="btn btn-primary mt-2">Voltar ao catálogo</Link>
    </div>
  )
}
