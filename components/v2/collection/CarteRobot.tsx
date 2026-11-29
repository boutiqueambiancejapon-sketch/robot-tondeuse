/**
 * CarteRobot — carte de la page collection /robots-tondeuses, rendue par le serveur (lisible sans JavaScript) :
 * photo, nom (lien vers l'avis ou la page de gamme, sur la bonne version, seulement s'il existe ; toute la carte y mène), mini-radar, note, prix daté ou « hors stock », bouton marchand.
 * « Plus d'infos » et « Comparer » sont des boutons simples, branchés par les composants client de la page.
 */
import Link from 'next/link'
import { MiniRadar } from '@/components/v2/gabarits/MiniRadar'
import { NoteSur10 } from '@/components/v2/gabarits/NoteSur10'
import { VignetteProduit } from '@/components/v2/gabarits/VignetteProduit'
import { BoutonAchat, PrixRobot } from './PrixRobot'
import type { AxeRadar } from '@/lib/modele/radar'
import type { CarteCollection as Donnees } from '@/lib/collection-page'

type Props = { c: Donnees; axes: AxeRadar[]; total: number; cache: boolean }

export function CarteRobot({ c, axes, total, cache }: Props) {
  const titre = `cr-${c.id}`
  return (
    <li
      className="cr-carte"
      data-id={c.id}
      data-k={c.cles.join(' ')}
      data-note={c.tri.note ?? ''}
      data-prix={c.tri.prix ?? ''}
      data-surface={c.tri.surface ?? ''}
      data-pente={c.pente ?? ''}
      hidden={cache}
    >
      <article aria-labelledby={titre}>
        <div className="cr-carte__haut">
          <VignetteProduit nom={c.nom} marque={c.marque} photo={c.photo} sizes="(min-width: 900px) 220px, 45vw" />
          <MiniRadar axes={axes} serie={c.serie} total={total} />
        </div>
        <h3 id={titre} className="cr-carte__nom">
          {c.href ? c.href.includes('#') ? <a className="cr-carte__lien" href={c.href}>{c.nom}</a> : <Link className="cr-carte__lien" href={c.href}>{c.nom}</Link> : c.nom}
        </h3>
        <p className="g-meta">{c.meta}</p>
        <p className="cr-verdict" hidden />
        <div className="cr-carte__ligne">
          <NoteSur10 note={c.note} taille="s" />
          <PrixRobot achat={c.achat} prix={c.prix} />
        </div>
        <BoutonAchat achat={c.achat} place="collection-carte" className="cr-carte__achat" />
        <div className="cr-carte__actions">
          <button type="button" className="g-ghost cr-js" data-infos={c.id} aria-haspopup="dialog">
            Plus d’infos
          </button>
          <button type="button" className="g-ghost cr-js" data-comparer={c.id} aria-pressed="false">
            Comparer
          </button>
        </div>
      </article>
    </li>
  )
}
