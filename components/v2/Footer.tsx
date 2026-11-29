import Link from 'next/link'
import { niche } from '@/niche.config'
import { FOOTER_V2, PIED_V2 } from '@/lib/menu-v2'
import { Mascotte } from './Mascotte'

/** Pied de page V2 : liens utiles et rappel de la méthode, lus dans le dossier du site (niches/<site>/menu.ts). */
export function Footer() {
  return (
    <div className="v2" style={{ display: 'contents' }}>
      <footer className="foot">
        <div className="wrap">
          <p className="foot-top">
            {PIED_V2.mascotte && <Mascotte pose={PIED_V2.mascotte} size={54} />}
            {niche.siteName}
          </p>
          <ul>
            {FOOTER_V2.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <p>{PIED_V2.texte}</p>
        </div>
      </footer>
    </div>
  )
}
