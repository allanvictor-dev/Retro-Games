const ARTES_POR_GENERO = {
  acao: '/artes/acao.jpg',
  aventura: '/artes/aventura.jpg',
  rpg: '/artes/rpg.jpg',
  plataforma: '/artes/plataforma.jpg',
  corrida: '/artes/corrida.jpg',
  esporte: '/artes/esporte.jpg',
  luta: '/artes/luta.jpg',
  estrategia: '/artes/estrategia.jpg',
}

const ARTE_PADRAO = '/artes/hero-vitrine.jpg'

function normalizar(valor) {
  return String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

export function obterArteJogo(jogo) {
  const lista = Array.isArray(jogo?.generos) ? jogo.generos : []
  const candidatas = lista
    .map(item => normalizar(typeof item === 'string' ? item : item?.nome))
    .map(chave => ARTES_POR_GENERO[chave])
    .filter(Boolean)

  if (candidatas.length === 0) return ARTE_PADRAO
  const indice = Number.isInteger(jogo?.id) ? Math.abs(jogo.id) % candidatas.length : 0
  return candidatas[indice]
}

export function obterFormatoConsole(nomePlataforma) {
  const nome = normalizar(nomePlataforma)
  if (nome.includes('super nintendo') || nome.includes('snes')) return 'snes'
  if (nome.includes('mega drive') || nome.includes('genesis')) return 'megadrive'
  if (nome.includes('nintendo 64') || nome.includes('n64')) return 'n64'
  if (nome.includes('playstation 2') || nome.includes('ps2')) return 'ps2'
  if (nome.includes('playstation') || nome.includes('ps1')) return 'ps1'
  if (nome.includes('game boy') || nome.includes('gba')) return 'gba'
  return 'snes'
}
