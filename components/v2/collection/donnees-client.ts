'use client'
/**
 * Chargement unique des détails de la page collection (fenêtre « Plus d'infos » et tiroir Comparer) : un seul appel,
 * au premier clic, partagé par les deux. En cas d'échec, l'appel suivant réessaie.
 */
import type { DonneesDetails as DonneesCollectionRobots } from '@/lib/collection-page'

let attente: Promise<DonneesCollectionRobots> | null = null

/** `source` : adresse du fichier JSON (QRT, 188 robots), ou les données elles-mêmes (petit catalogue du site modèle). */
export type SourceDetails = string | DonneesCollectionRobots

export function chargerDonnees(source: SourceDetails): Promise<DonneesCollectionRobots> {
  if (typeof source !== 'string') return Promise.resolve(source)
  const url = source
  if (!attente) {
    attente = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status}`)
        return r.json() as Promise<DonneesCollectionRobots>
      })
      .catch((e) => {
        attente = null
        throw e
      })
  }
  return attente
}

/**
 * Feuille (iPhone) ou fenêtre centrée (ordinateur) sur <dialog> : focus gardé dans la fenêtre par showModal, Échap ferme,
 * et le bouton retour du téléphone aussi (une entrée d'historique par ouverture).
 */
export function ouvrirFeuille(d: HTMLDialogElement, cle: string, fermee: () => void) {
  if (d.open) return
  d.showModal()
  document.documentElement.classList.add('cr-bloque')
  history.pushState({ ...(history.state ?? {}), feuille: cle }, '')
  const retour = () => d.open && d.close()
  const fin = () => {
    window.removeEventListener('popstate', retour)
    document.documentElement.classList.remove('cr-bloque')
    if (history.state?.feuille === cle) history.back()
    fermee()
  }
  window.addEventListener('popstate', retour)
  d.addEventListener('close', fin, { once: true })
}

/** Clic sur le fond gris (hors de la boîte) : ferme. */
export function clicFond(e: React.MouseEvent<HTMLDialogElement>) {
  if (e.target === e.currentTarget) e.currentTarget.close()
}
