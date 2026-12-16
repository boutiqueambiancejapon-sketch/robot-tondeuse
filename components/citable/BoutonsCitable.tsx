'use client'
/**
 * Île client du bloc « source citable » : les 3 boutons seulement (le tableau reste rendu par le serveur).
 * Copier le tableau : presse-papiers en text/html ET text/plain, avec la ligne « Source : site, adresse ».
 * Intégrer : code HTML à coller (tableau + lien vers la page). Citer : phrase prête. Retour « Copié » 2 s.
 */
import { useState } from 'react'
import { ClipboardCopy, Code, Quote } from 'lucide-react'
import type { libellesCitable } from '@/lib/citable'

type Etat = null | { qui: 'copier' | 'integrer' | 'citer'; ok: boolean }

async function ecrire(texte: string, html?: string): Promise<boolean> {
  try {
    if (html && typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([texte], { type: 'text/plain' }),
        }),
      ])
      return true
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(texte)
      return true
    }
  } catch {
    /* repli ci-dessous */
  }
  // Repli (ancien navigateur, page sans permission) : zone de texte temporaire.
  const z = document.createElement('textarea')
  z.value = texte
  z.setAttribute('readonly', '')
  z.style.position = 'fixed'
  z.style.opacity = '0'
  document.body.appendChild(z)
  z.select()
  const ok = document.execCommand('copy')
  z.remove()
  return ok
}

export function BoutonsCitable({
  html,
  texte,
  integrer,
  citer,
  t,
}: {
  html: string
  texte: string
  integrer: string
  citer: string
  t: ReturnType<typeof libellesCitable>
}) {
  const [etat, setEtat] = useState<Etat>(null)
  const agir = (qui: NonNullable<Etat>['qui'], txt: string, h?: string) => async () => {
    const ok = await ecrire(txt, h)
    setEtat({ qui, ok })
    window.setTimeout(() => setEtat(null), 2000)
  }
  const libelle = (qui: NonNullable<Etat>['qui'], base: string) => (etat?.qui === qui ? (etat.ok ? t.copie : t.echec) : base)
  return (
    <>
      <div className="citable-boutons" role="group" aria-label={t.groupe}>
        <button type="button" className="citable-bouton" onClick={agir('copier', texte, html)} data-etat={etat?.qui === 'copier' ? 'fait' : undefined}>
          <ClipboardCopy aria-hidden size={16} />
          {libelle('copier', t.copier)}
        </button>
        <button type="button" className="citable-bouton" onClick={agir('integrer', integrer)} data-etat={etat?.qui === 'integrer' ? 'fait' : undefined}>
          <Code aria-hidden size={16} />
          {libelle('integrer', t.integrer)}
        </button>
        <button type="button" className="citable-bouton" onClick={agir('citer', citer)} data-etat={etat?.qui === 'citer' ? 'fait' : undefined}>
          <Quote aria-hidden size={16} />
          {libelle('citer', t.citer)}
        </button>
        <span className="citable-annonce" aria-live="polite">
          {etat ? (etat.ok ? t.copie : t.echec) : ''}
        </span>
      </div>
      <p className="citable-licence">{t.licence}</p>
    </>
  )
}
