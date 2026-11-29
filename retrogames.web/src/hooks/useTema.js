import { useEffect, useState } from 'react'

const CHAVE_TEMA = 'retrogames.tema'

function obterTemaInicial() {
  try {
    const salvo = window.localStorage.getItem(CHAVE_TEMA)
    if (salvo === 'dark' || salvo === 'light') return salvo
  } catch {
    // Ignora indisponibilidade de storage
  }

  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }

  return 'light'
}

export function useTema() {
  const [tema, setTema] = useState(obterTemaInicial)

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema)
    document.documentElement.setAttribute('data-bs-theme', tema)

    try {
      window.localStorage.setItem(CHAVE_TEMA, tema)
    } catch {
      // Ignora indisponibilidade de storage
    }
  }, [tema])

  function alternarTema() {
    setTema(atual => (atual === 'dark' ? 'light' : 'dark'))
  }

  return {
    tema,
    ehEscuro: tema === 'dark',
    alternarTema,
  }
}
