'use client'
/**
 * Fenêtre « alerte prix » des fiches du gabarit C (retour du propriétaire, 11/12/2026 : « une petite modale direct au lieu
 * de me faire scroll tout en bas »). Un seul <dialog> par fiche ; tout élément [data-ouvre-alerte] l'ouvre sans faire
 * défiler la page (barre d'achat collante, bloc prix). Arrivée depuis une carte (lien fiche#alerte-prix) : elle s'ouvre.
 * Feuille qui monte du bas sur téléphone, fenêtre centrée sur ordinateur (styles/gabarit-c.css, .alerte-modale).
 * Fermeture : croix, clic sur le fond, Échap. Focus gardé dans la fenêtre (showModal + boucle de Tab), rendu à l'élément
 * qui l'a ouverte. Sans JavaScript : la fenêtre reste fermée, la fiche se lit normalement.
 */
import { useEffect, useRef } from 'react'
import { fx } from '@/lib/i18n/langue'

const ANCRE = 'alerte-prix'
const FOCUSABLES = 'a[href], button:not([disabled]), input:not([disabled]):not([hidden]), select, textarea, [tabindex]:not([tabindex="-1"])'

/**
 * `produit` et `marchand` : repères lus par l'essai sans envoi (scripts/alertes/essai.mjs) quand l'alerte e-mail est ouverte.
 * Plusieurs fenêtres sur une page (classements de Quel Robot Tondeuse, 11/12/2026) : `cle` = valeur de [data-ouvre-alerte]
 * à laquelle la fenêtre répond. La fenêtre `principale` (id alerte-prix) répond aussi au bouton sans valeur et à #alerte-prix ;
 * les autres ont l'id alerte-prix-<cle>. `classe` : habillage propre au gabarit (alerte-modale-a pour Quel Robot Tondeuse).
 */
export function AlerteModale({
  titre,
  produit,
  marchand,
  cle,
  principale = true,
  classe,
  children,
}: {
  titre: string
  produit?: string
  marchand?: string
  cle?: string
  principale?: boolean
  classe?: string
  children: React.ReactNode
}) {
  const boite = useRef<HTMLDialogElement>(null)
  const retour = useRef<HTMLElement | null>(null)
  const idFenetre = principale || !cle ? ANCRE : `${ANCRE}-${cle}`

  useEffect(() => {
    const d = boite.current
    if (!d) return
    const ouvrir = (depuis: HTMLElement | null) => {
      if (d.open) return
      retour.current = depuis
      d.showModal()
      // Le focus va sur la croix (premier élément) : pas de clavier qui surgit sur iPhone avant que la fenêtre soit lue.
      d.querySelector<HTMLElement>('.alerte-modale-fermer')?.focus({
        preventScroll: true,
      })
    }
    const clic = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-ouvre-alerte]')
      if (!b) return
      // React écrit un attribut booléen `data-ouvre-alerte` sous la forme « true » (boutons des fiches du gabarit C) :
      // « true » ou vide = bouton sans clé, pour la fenêtre principale (incident du 12/12/2026 sur la literie).
      const brut = b.getAttribute('data-ouvre-alerte') ?? ''
      const v = brut === 'true' ? '' : brut
      if (!(v === (cle ?? '') || (idFenetre === ANCRE && v === ''))) return
      e.preventDefault()
      ouvrir(b)
    }
    const fermee = () => {
      if (location.hash === `#${idFenetre}`) history.replaceState(null, '', location.pathname + location.search)
      retour.current?.focus({ preventScroll: true })
    }
    const tab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const f = [...d.querySelectorAll<HTMLElement>(FOCUSABLES)].filter((x) => x.offsetParent !== null || x === document.activeElement)
      if (!f.length) return
      const premier = f[0]
      const dernier = f[f.length - 1]
      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault()
        dernier.focus()
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault()
        premier.focus()
      }
    }
    const ancre = () => {
      if (location.hash === `#${idFenetre}`) ouvrir(null)
    }
    document.addEventListener('click', clic)
    window.addEventListener('hashchange', ancre)
    d.addEventListener('close', fermee)
    d.addEventListener('keydown', tab)
    if (location.hash === `#${idFenetre}`) ouvrir(null)
    return () => {
      document.removeEventListener('click', clic)
      window.removeEventListener('hashchange', ancre)
      d.removeEventListener('close', fermee)
      d.removeEventListener('keydown', tab)
    }
  }, [cle, idFenetre])

  // Clic sur le fond : la cible est le <dialog> lui-même (le contenu est dans .alerte-modale-boite).
  const fond = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close()
  }

  return (
    <dialog ref={boite} id={idFenetre} className={classe ? `alerte-modale ${classe}` : 'alerte-modale'} aria-labelledby={`${idFenetre}-nom`} data-cle={cle} data-produit={produit} data-marchand={marchand} onClick={fond}>
      <div className="alerte-modale-boite">
        <div className="alerte-modale-haut">
          <p id={`${idFenetre}-nom`} className="alerte-modale-titre">
            {titre}
          </p>
          <button type="button" className="alerte-modale-fermer" aria-label={fx('Fermer', 'Sluiten')} onClick={() => boite.current?.close()}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
