export function Carregando({ mensagem = 'Carregando...' }) {
  return (
    <div className="rg-estado justify-content-center py-4" role="status" aria-live="polite">
      <span className="rg-carregando-barras" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="fw-semibold">{mensagem}</span>
    </div>
  )
}

export function MensagemErro({ mensagem, tentarNovamente }) {
  return (
    <div className="rg-estado rg-estado-erro" role="alert">
      <span className="rg-estado-icone" aria-hidden="true">!</span>
      <div className="flex-grow-1">
        <p className="mb-0 fw-semibold">{mensagem}</p>
        {tentarNovamente && (
          <button type="button" className="btn btn-outline-danger btn-sm mt-2"
            onClick={tentarNovamente}>
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  )
}

export function EstadoVazio({ mensagem = 'Nenhum jogo encontrado.' }) {
  return (
    <div className="rg-estado rg-estado-vazio" role="status">
      <svg width="40" height="40" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="24" height="22" rx="3" fill="#eeece7" stroke="#c9c6be" strokeWidth="1.5" />
        <rect x="6" y="6" width="16" height="2.5" rx="1" fill="#c9c6be" />
        <rect x="6" y="11" width="16" height="10" rx="1.5" fill="#faf9f6" stroke="#c9c6be" />
      </svg>
      <p className="mb-0 fw-semibold">{mensagem}</p>
    </div>
  )
}
