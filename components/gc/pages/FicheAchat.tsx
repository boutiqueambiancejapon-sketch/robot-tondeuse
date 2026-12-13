/**
 * Bloc d'achat de la fiche V2 du gabarit C : meilleur prix et son enseigne, bouton, chaque enseigne avec l'heure du
 * relevé, la livraison et le stock quand le flux les donne, puis « Même gamme ». Liens partenaires par /go/.
 */
import Link from 'next/link'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import type { FichesSite } from '@/niches/types'
import { avecPrix, chez, prixV2, releveTxt, voir, type OffreV2 } from '@/lib/gc/v2'
import { mentionLiens, profilC } from '@/lib/gc/profil'
import { SuiviRappel } from '../FicheClient'
import { t } from '@/lib/i18n/interface'
import { estNl, fx } from '@/lib/i18n/langue'

const livraison = (o: OffreV2) => (o.livraison === null || o.livraison === undefined ? fx('livraison non indiquée', 'levering niet vermeld') : o.livraison === 0 ? fx('livraison offerte', 'gratis levering') : fx(`livraison ${euros(o.livraison)}`, `levering ${euros(o.livraison)}`))

/** `alerte` : libellé du bouton qui ouvre la fenêtre d'alerte prix (components/gc/AlerteModale), seulement avec un prix. */
export function BlocAchat({ id, offres, horsVente, alerte }: { id: string; offres: OffreV2[]; horsVente?: boolean; alerte: string | null }) {
  const p = avecPrix(offres)
  const b = p[0]
  if (!b)
    return (
      <div className="meilleur">
        <div className="gros petit-gros">{horsVente ? 'Pas en vente' : 'Prix chez le marchand'}</div>
        <p className="ou">{horsVente ? 'Ni Amazon ni la Fnac ne le vendaient au dernier relevé.' : 'Le prix s’affiche chez le marchand au clic.'}</p>
        {!horsVente && offres[0] && (
          <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={offres[0].go}>
            {voir(offres[0].marchand)}
          </a>
        )}
      </div>
    )
  return (
    <div className="meilleur">
      <div className="gros">{euros(b.prix as number)}</div>
      <p className="ou">
        {estNl() ? (
          <>
            Beste prijs van vandaag bij {b.marchand}
            {p.length > 1 ? ` (${p.length} winkels vergeleken)` : ''}.
          </>
        ) : (
          <>
            Meilleur prix relevé, {chez(b.marchand)}
            {p.length > 1 ? ` sur ${p.length} enseignes` : ''}.
          </>
        )}
      </p>
      <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={b.go}>
        {voir(b.marchand)}
      </a>
      <div className="enseignes">
        {p.map((o, i) => (
          <div key={o.marchand} className="enseigne">
            <span className="qui">
              {o.marchand}
              {i === 0 && p.length > 1 && (p[1].prix as number) - (o.prix as number) >= 1 && <span className="eti">{fx('le moins cher', 'goedkoopst')}</span>}
            </span>
            <span className="p">{euros(o.prix as number)}</span>
            <span className="det">
              <span>
                {releveTxt(o).replace(/^r/, 'R')}
                {o.marchand === 'Amazon' ? '' : ` · ${livraison(o)}`}
                {o.stock ? fx(' · en stock', ' · op voorraad') : ''}
              </span>
              <a rel="sponsored nofollow noopener" target="_blank" href={o.go}>
                {fx('Voir l’offre', 'Bekijk het aanbod')}
              </a>
            </span>
          </div>
        ))}
      </div>
      {/* Marchand sans prix affichable (Amazon.be sur Quelle TV choisir) : bouton sous les marchands, jamais de prix. */}
      {offres
        .filter((o) => o.prix === null)
        .map((o) => (
          <a key={o.marchand} className="btn btn-ligne btn-sans-prix" rel="sponsored nofollow noopener" target="_blank" href={o.go}>
            {o.marchand} · {t('voirLePrix')}
          </a>
        ))}
      <SuiviRappel id={id} prix={b.prix as number} />
      {alerte && (
        <button type="button" className="alerte-lien" data-ouvre-alerte aria-haspopup="dialog">
          {alerte}
        </button>
      )}
      <p className="part">{mentionLiens(offres.map((o) => o.marchand))}</p>
    </div>
  )
}

export function MemeGamme({ f, x, gammes }: { f: FichesSite; x: ProduitA; gammes: string[][] }) {
  const g = gammes.find((ids) => ids.includes(x.p.id))
  if (!g) return null
  const tous = produitsA(f)
  const ys = g.map((id) => tous.find((y) => y.p.id === id)).filter((y): y is ProduitA => Boolean(y))
  if (ys.length < 2) return null
  return (
    <div className="versions">
      <p>{fx('Même gamme', 'Zelfde reeks')}</p>
      <div className="choix">
        {ys.map((y) => {
          const pr = prixV2(f, y.p)
          return (
            <Link key={y.p.id} href={y.href} aria-current={y.p.id === x.p.id ? 'page' : undefined}>
              <b>{y.p.modele}</b>
              <span>
                {pr !== null ? euros(pr) : fx('pas de prix relevé', 'geen prijs gevonden')} · {profilC().court(y.p).replace(' lumens', ' lm')}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
