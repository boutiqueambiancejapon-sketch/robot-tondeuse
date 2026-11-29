'use client'
/** Jardin enregistré dans le navigateur, partagé par tous les composants de la page (évènement « qrt-jardin »). */
import { useMemo, useSyncExternalStore } from 'react'
import { CLE_JARDIN, EVT_JARDIN, lireJardin, type Jardin } from '@/lib/mon-jardin'

const abonner = (f: () => void) => {
  window.addEventListener(EVT_JARDIN, f)
  window.addEventListener('storage', f)
  return () => {
    window.removeEventListener(EVT_JARDIN, f)
    window.removeEventListener('storage', f)
  }
}
const brut = () => {
  try {
    return localStorage.getItem(CLE_JARDIN)
  } catch {
    return null
  }
}

export function useJardin(): Jardin | null {
  const s = useSyncExternalStore(abonner, brut, () => null)
  return useMemo(() => lireJardin(s), [s])
}

export function enregistrerJardin(j: Jardin | null) {
  try {
    if (j) localStorage.setItem(CLE_JARDIN, JSON.stringify(j))
    else localStorage.removeItem(CLE_JARDIN)
  } catch {
    /* navigation privée : le jardin vaut pour cette page seulement */
  }
  window.dispatchEvent(new Event(EVT_JARDIN))
}
