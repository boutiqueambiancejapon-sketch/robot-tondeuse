'use client'
/**
 * Parties interactives de la fiche V2 du gabarit C : galerie (vignettes), barre d'achat collante (iPhone et
 * ordinateur, quand le bloc d'achat sort de l'écran) et suivi du prix dans le navigateur (aucun e-mail, aucun compte).
 * Sans JavaScript : la première photo, pas de barre, le bouton de suivi ne fait rien.
 */
import Image from 'next/image'
import { useEffect, useState, useSyncExternalStore } from 'react'

type Photo = { src: string; source: string; credit?: boolean }

export function Galerie({ photos, nom, vide }: { photos: Photo[]; nom: string; vide?: React.ReactNode }) {
  const [i, setI] = useState(0)
  const g = photos[i]
  return (
    <div className="galerie">
      <div className="grande">{g ? <Image src={g.src} alt={g.credit ? nom : `${nom}, photo ${g.source}`} width={800} height={800} priority unoptimized /> : vide}</div>
      <p className="legende">{g ? `Photo : ${g.source}` : vide ? 'Schéma dessiné d’après la fiche de la marque, pas une photo' : 'Aucune photo chez nos partenaires'}</p>
      {photos.length > 1 && (
        <div className="vignettes">
          {photos.map((p, k) => (
            <button key={p.src} type="button" aria-current={k === i} aria-label={`Photo ${k + 1} : ${p.source}`} onClick={() => setI(k)}>
              <Image src={p.src} alt="" width={72} height={72} unoptimized />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Collante({ children }: { children: React.ReactNode }) {
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const bloc = document.querySelector('.meilleur')
    if (!bloc) return
    const o = new IntersectionObserver(([e]) => setVis(!e.isIntersecting && e.boundingClientRect.top < 0))
    o.observe(bloc)
    return () => o.disconnect()
  }, [])
  return (
    // Cachée : inerte (aucun lien atteignable au clavier sous aria-hidden, Lighthouse aria-hidden-focus, 09/12/2026).
    <div className={`collante${vis ? ' visible' : ''}`} aria-hidden={!vis} inert={!vis}>
      {children}
    </div>
  )
}

const EVT = 'gc-suivi'
const abonner = (f: () => void) => {
  window.addEventListener('storage', f)
  window.addEventListener(EVT, f)
  return () => {
    window.removeEventListener('storage', f)
    window.removeEventListener(EVT, f)
  }
}
const eur = (n: number) => `${n.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €`
const jour = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')

/** « Suivre le prix » : garde le prix du jour dans ce navigateur ; au retour, dit s'il a baissé ou monté. */
export function Suivi({ id, prix, date }: { id: string; prix: number | null; date: string | null }) {
  const cle = `gc-suivi-${id}`
  const brut = useSyncExternalStore(
    abonner,
    () => {
      try {
        return localStorage.getItem(cle)
      } catch {
        return null
      }
    },
    () => null,
  )
  let s: { prix: number; date: string } | null = null
  try {
    s = JSON.parse(brut ?? 'null')
  } catch {
    s = null
  }
  if (!prix || !date) return <p className="doux">Pas de prix relevé aujourd’hui : rien à suivre pour l’instant.</p>
  const d = s ? Math.round(s.prix - prix) : 0
  const phrase = !s ? null : d > 0 ? `Il a baissé de ${eur(d)} depuis votre visite du ${jour(s.date)}.` : d < 0 ? `Il a monté de ${eur(-d)} depuis votre visite du ${jour(s.date)}.` : `Même prix que lors de votre visite du ${jour(s.date)}.`
  const basculer = () => {
    try {
      if (s) localStorage.removeItem(cle)
      else localStorage.setItem(cle, JSON.stringify({ prix, date }))
      window.dispatchEvent(new Event(EVT))
    } catch {
      /* navigation privée : rien n'est gardé */
    }
  }
  return (
    <div className="suivi">
      <button className="btn btn-nuit" type="button" aria-pressed={Boolean(s)} onClick={basculer}>
        {s ? 'Ne plus suivre le prix' : 'Suivre le prix'}
      </button>
      {phrase && (
        <p aria-live="polite">
          <strong>{phrase}</strong>
        </p>
      )}
    </div>
  )
}
