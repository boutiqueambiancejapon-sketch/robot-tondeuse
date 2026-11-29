/**
 * CarteRobot — carte de la page collection /robots-tondeuses, rendue par le serveur (lisible sans JavaScript) :
 * photo, nom (lien vers l'avis seulement s'il existe), mini-radar, note, prix daté ou « hors stock », bouton marchand.
 * « Plus d'infos » et « Comparer » sont des boutons simples, branchés par les composants client de la page.
 */
import Link from 'next/link'
import { MiniRadar } from '@/components/v2/gabarits/MiniRadar'
import { NoteSur10 } from '@/components/v2/gabarits/NoteSur10'
import { VignetteProduit } from '@/components/v2/gabarits/VignetteProduit'
import { dateCourte, euros } from '@/lib/gabarits'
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
      hidden={cache}
    >
      <article aria-labelledby={titre}>
        <div className="cr-carte__haut">
          <VignetteProduit nom={c.nom} marque={c.marque} photo={c.photo} sizes="(min-width: 900px) 220px, 45vw" />
          <MiniRadar axes={axes} serie={c.serie} total={total} />
        </div>
        <h3 id={titre} className="cr-carte__nom">
          {c.href ? <Link href={c.href}>{c.nom}</Link> : c.nom}
        </h3>
        <p className="g-meta">{c.meta}</p>
        <div className="cr-carte__ligne">
          <NoteSur10 note={c.note} taille="s" />
          <p className="cr-prix">
            {c.achat ? (
              c.prix ? (
                <>
                  <b>{euros(c.prix.montant)}</b>
                  <small>
                    {c.prix.source} le {dateCourte(c.prix.date)}
                  </small>
                </>
              ) : (
                <small>prix du jour chez {c.achat.marchand}</small>
              )
            ) : (
              <>
                <b>Hors stock</b>
                <small>{c.prix ? `prix public ${euros(c.prix.montant)} au ${dateCourte(c.prix.date)}` : 'chez nos partenaires'}</small>
              </>
            )}
          </p>
        </div>
        {c.achat ? (
          <a className="btn g-btn cr-carte__achat" href={c.achat.url} rel="sponsored nofollow noopener" target="_blank" data-place="collection-carte">
            {c.achat.marchand === 'Amazon' ? 'Voir sur Amazon' : `Voir chez ${c.achat.marchand}`}
          </a>
        ) : null}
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
