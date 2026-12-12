'use client'

/**
 * StickyCTA — la barre d'achat de l'article (.buybar), seul élément collé en bas de l'écran.
 * Elle apparaît après 400 px de défilement et reprend le premier lien `stickyCta` de l'article.
 * 'use client' isolé : la page article reste un Server Component.
 */

import { useState, useEffect } from 'react'
import { merchantLink, wording, type StickyCTAItem } from './sticky-wording'

type Props = {
  items?: StickyCTAItem[]
  /** Phrase d'accroche de l'article, affichée quand le lien n'a pas de nom de produit. */
  message?: string
  /** Robot dont la fenêtre d'alerte prix est sur la page (components/alertes/AlerteQrt.tsx) : petit bouton cloche. */
  alerte?: { id: string; libelle: string }
}

export function StickyCTA({ items, message, alerte }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const item = items?.[0]
  if (!item?.url) return null

  const { title, button } = wording(item.label, message)
  const { href, rel } = merchantLink(item.url, item.label)

  return (
    <div className={visible ? 'buybar show' : 'buybar'} role="complementary" aria-label="Offre partenaire" inert={!visible}>
      <div className="buybar-t">
        <b>{title}</b>
        <span>Lien partenaire · prix à vérifier</span>
      </div>
      <div className="buybar-a">
        {alerte ? (
          <button type="button" className="buybar-alerte" data-ouvre-alerte={alerte.id} aria-haspopup="dialog" aria-label={alerte.libelle} title={alerte.libelle}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
          </button>
        ) : null}
        <a className="btn" href={href} rel={rel} target="_blank">
          {button}
        </a>
      </div>
    </div>
  )
}
