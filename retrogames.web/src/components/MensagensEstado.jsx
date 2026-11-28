export function Carregando({ mensagem = 'Carregando...', texto }) {
  return (
    <div className="rg-estado justify-content-center py-4" role="status" aria-live="polite">
      <span className="rg-carregando-barras" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="fw-semibold">{texto || mensagem}</span>
    </div>
  )
}

export function MensagemErro({ mensagem, tentarNovamente, aoTentarNovamente }) {
  if (!mensagem) return null
  const acao = tentarNovamente || aoTentarNovamente

  return (
    <div className="rg-estado rg-estado-erro" role="alert">
      <span className="rg-estado-icone" aria-hidden="true">!</span>
      <div className="flex-grow-1">
        <p className="mb-0 fw-semibold">{mensagem}</p>
        {acao && (
          <button type="button" className="btn btn-outline-danger btn-sm mt-2" onClick={acao}>
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  )
}

export function EstadoVazio({ mensagem = 'Nenhum jogo encontrado.', titulo, children }) {
  return (
    <div className="rg-estado rg-estado-vazio" role="status">
      <svg width="42" height="42" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="24" height="22" rx="3" fill="#d4d2d8" stroke="#1f1d24" strokeWidth="1.5" />
        <rect x="6" y="6" width="16" height="2.5" rx="1" fill="#4a4754" />
        <rect x="6" y="11" width="16" height="10" rx="1.5" fill="#f6f4ee" stroke="#1f1d24" />
      </svg>
      <p className="mb-0 fw-semibold">{titulo || mensagem}</p>
      {children}
    </div>
  )
}
