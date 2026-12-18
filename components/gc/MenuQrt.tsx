'use client'
/**
 * Menu complet de Quel Robot Tondeuse dans le gabarit C (propriétaire, 18/12/2026 : « il manque plein de trucs ») :
 * le bouton « Menu » ouvre l'ancien menu MenuV3 (classement, quiz, recherche, onglets, critères), tel qu'avant.
 * Le panneau est rendu après l'en-tête, hors de sa pile d'affichage, pour passer au-dessus de toute la page.
 */
import { useState } from 'react'
import type { DonneesMenu } from '@/lib/server/menu-v3'
import { MenuV3 } from '@/components/v2/menu-v3/MenuV3'

export function EnteteMenuQrt({ menu, children }: { menu: DonneesMenu; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="top">
        <div className="wrap">
          {children}
          <button className="crit menu-qrt" type="button" aria-expanded={open} aria-controls="menu-v3" onClick={() => setOpen(true)}>
            <i aria-hidden="true" />
            Menu
          </button>
        </div>
      </header>
      <div className="v2" style={{ display: 'contents' }}>
        <MenuV3 donnees={menu} pilote={{ open, fermer: () => setOpen(false) }} />
      </div>
    </>
  )
}
