'use client'
/**
 * VarianteHash — complément de VariantesGamme : un lien interne de Next change l'adresse sans recharger la page,
 * et :target ne suit pas. On lit donc l'ancre #v=<id> à l'arrivée et à chaque changement, puis on montre ce panneau seul.
 */
import { useEffect } from 'react'

export function VarianteHash() {
  useEffect(() => {
    const appliquer = () => {
      const boite = document.getElementById('vg')
      const id = decodeURIComponent(location.hash.slice(1))
      const panneaux = boite ? Array.from(boite.querySelectorAll<HTMLElement>('.vg-panneau')) : []
      const cible = panneaux.find((p) => p.id === id)
      if (!boite || !cible) return
      boite.dataset.js = '1'
      for (const p of panneaux) p.hidden = p !== cible
    }
    appliquer()
    window.addEventListener('hashchange', appliquer)
    return () => window.removeEventListener('hashchange', appliquer)
  }, [])
  return null
}
