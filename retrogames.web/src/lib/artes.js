const CAPAS_POR_JOGO = {
  'advance wars': '/capas/advance-wars.jpg',
  'castlevania: symphony of the night': '/capas/castlevania-symphony-of-the-night.jpg',
  'chrono trigger': '/capas/chrono-trigger.jpg',
  'crash bandicoot': '/capas/crash-bandicoot.png',
  'crash bandicoot 3: warped': '/capas/crash-bandicoot-3-warped.jpg',
  'donkey kong country': '/capas/donkey-kong-country.png',
  'final fantasy vii': '/capas/final-fantasy-vii.jpg',
  'god of war': '/capas/god-of-war.jpg',
  'golden axe': '/capas/golden-axe.png',
  'goldeneye 007': '/capas/goldeneye-007.jpg',
  'gran turismo 2': '/capas/gran-turismo-2.jpg',
  'mario kart 64': '/capas/mario-kart-64.jpg',
  'metal gear solid': '/capas/metal-gear-solid.png',
  'metal slug x': '/capas/metal-slug-x.jpg',
  'mortal kombat ii': '/capas/mortal-kombat-ii.png',
  'nights into dreams': '/capas/nights-into-dreams.jpg',
  'panzer dragoon saga': '/capas/panzer-dragoon-saga.jpg',
  'pokemon emerald': '/capas/pokemon-emerald.jpg',
  'pokemon red': '/capas/pokemon-red.webp',
  'pokemon stadium': '/capas/pokemon-stadium.jpg',
  'resident evil 2': '/capas/resident-evil-2.png',
  'shadow of the colossus': '/capas/shadow-of-the-colossus.jpg',
  'sonic the hedgehog': '/capas/sonic-the-hedgehog.jpg',
  'sonic the hedgehog 2': '/capas/sonic-the-hedgehog-2.jpg',
  'street fighter ii turbo': '/capas/street-fighter-ii-turbo.png',
  'streets of rage 2': '/capas/streets-of-rage-2.jpg',
  'super mario 64': '/capas/super-mario-64.png',
  'super mario world': '/capas/super-mario-world.png',
  'super metroid': '/capas/super-metroid.jpg',
  'tekken 3': '/capas/tekken-3.jpg',
  tetris: '/capas/tetris.jpg',
  'the king of fighters 98': '/capas/the-king-of-fighters-98.jpg',
  'the legend of zelda: a link to the past': '/capas/the-legend-of-zelda-a-link-to-the-past.jpg',
  'the legend of zelda: links awakening': '/capas/the-legend-of-zelda-links-awakening.png',
  'the legend of zelda: ocarina of time': '/capas/the-legend-of-zelda-ocarina-of-time.jpg',
}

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
  const capaJogo = CAPAS_POR_JOGO[normalizar(jogo?.nome)]
  if (capaJogo) return capaJogo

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
