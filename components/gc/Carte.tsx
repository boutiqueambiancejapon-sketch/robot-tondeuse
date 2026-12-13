/**
 * Carte e-commerce du gabarit C (préversion V2 validée le 02/12/2026) : grande photo, marque, modèle, note (ou « pas de
 * note »), chiffres publiés, recul pour 100 pouces, meilleur prix daté et son enseigne, autres enseignes, bouton
 * d'achat par /go/ et case « Comparer ». Les data-* servent aux filtres et au tri (components/gc/Outils.tsx).
 * Même carte pour les modèles notés et pour les modèles Amazon sans note.
 */
import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { euros, noteFr } from '@/lib/ga/format'
import { avecPrix, chez, plusBas, releveTxt, voir, type OffreV2 } from '@/lib/gc/v2'
import { insecables } from '@/lib/gc/insecables'
import { AlerteMini } from './AlerteMini'
import { fx } from '@/lib/i18n/langue'

export type CarteDonnees = {
  id: string
  href: string | null
  marque: string
  modele: string
  nom: string
  /** undefined : modèle Amazon sans note (fiche officielle pas lue) ; null : trop de chiffres non publiés. */
  note?: number | null
  /** Site sans barème (Quelle TV choisir au lancement) : aucune mention de note sur la carte. */
  sansNote?: boolean
  specs: string
  /** Visuel de la niche quand il n'y a pas de photo (coupe d'un matelas…), dessiné depuis les données publiées. */
  visuel?: React.ReactNode
  recul?: { txt: string; r: [number, number] | null }
  /** credit : photo d'un marchand servie par le site, créditée sous la photo. */
  image: { src: string; source: string; credit?: boolean } | null
  offres: OffreV2[]
  horsVente?: boolean
  /** Lien vers le formulaire d'alerte prix de la fiche, ou null (alertes fermées, pas de prix du jour). */
  alerte?: string | null
  attrs: Record<string, string>
  cmp?: boolean
}

function MiniEcran({ r }: { r: [number, number] }) {
  const w = (v: number) => Math.max(2, Math.min(v / 3.5, 1) * 44).toFixed(1)
  return (
    <svg viewBox="0 0 48 12" aria-hidden="true">
      <rect x="0" y="0" width="3" height="12" style={{ fill: 'var(--c-nuit)' }} />
      <rect x="3" y="5" width="44" height="2" style={{ fill: 'var(--c-ligne-forte)' }} />
      <rect x="3" y="4" width={w(r[1])} height="4" style={{ fill: 'var(--c-mais)' }} />
      <rect x="3" y="4" width={w(r[0])} height="4" style={{ fill: 'var(--c-nuit)' }} />
    </svg>
  )
}

const Btn = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={href}>
    {children}
  </a>
)

export function Carte({ d }: { d: CarteDonnees }) {
  const prix = avecPrix(d.offres)
  const b = prix[0]
  const sansPrix = d.horsVente ? undefined : d.offres[0]
  const data = Object.fromEntries(Object.entries(d.attrs).map(([k, v]) => [`data-${k}`, v]))
  const photo = d.image && <Image src={d.image.src} alt={d.image.credit ? d.nom : `${d.nom}, ${fx('photo', 'foto')} ${d.image.source}`} width={400} height={300} loading="lazy" unoptimized />
  const credit = d.image?.credit ? <span className="photo-credit">Photo : {d.image.source}</span> : null
  const vue = photo || d.visuel || null
  return (
    <article className="carte" {...data}>
      {d.href ? (
        <Link className="photo" href={d.href} tabIndex={-1} aria-hidden="true">
          {vue}
          {credit}
        </Link>
      ) : (
        <span className="photo">
          {vue}
          {credit}
        </span>
      )}
      <div className="corps">
        <div className="ligne1">
          <div>
            <div className="marque">{d.marque}</div>
            <h3>{d.href ? <Link href={d.href}>{insecables(d.modele)}</Link> : insecables(d.modele)}</h3>
          </div>
          {!d.sansNote && (
          <div className="note">
            {typeof d.note === 'number' ? (
              <>
                {noteFr(d.note)}
                <small>/10</small>
              </>
            ) : (
              <small>pas de note</small>
            )}
          </div>
          )}
        </div>
        <p className="specs">{insecables(d.specs)}</p>
        {d.recul && (
          <p className="recul">
            {d.recul.r && <MiniEcran r={d.recul.r} />}
            <span>{insecables(d.recul.txt)}</span>
          </p>
        )}
        <div className="prix">
          {b ? (
            <>
              <span className="gros">{euros(b.prix as number)}</span>
              <span className="ou">
                {chez(b.marchand)}, {releveTxt(b)}
              </span>
              {plusBas(d.offres) && <span className="meilleur-prix">{fx(`Meilleur prix sur ${prix.length} enseignes`, `Beste prijs van ${prix.length} winkels`)}</span>}
              {prix.slice(1).map((o) => (
                <a key={o.marchand} className="autre" rel="sponsored nofollow noopener" target="_blank" href={o.go}>
                  {o.marchand} : {euros(o.prix as number)}
                </a>
              ))}
            </>
          ) : (
            <span className="sans-prix">{d.horsVente ? fx('Aucun prix chez nos partenaires : pas en vente en ce moment.', 'Geen prijs bij onze partners: nu niet te koop.') : fx('Prix affiché chez le marchand au clic.', 'De prijs staat bij de winkel.')}</span>
          )}
        </div>
        {/* Pied de carte (retour du propriétaire, 11/12/2026 : « pas très pro ») : bouton marchand en pleine largeur, puis
            une ligne secondaire de 2 petits boutons de même hauteur. Le garde-fou carte-deborde de qa-visuel refuse tout
            élément qui sort de la carte. */}
        <div className="actions">
          {b ? (
            <Btn href={b.go}>{voir(b.marchand)}</Btn>
          ) : sansPrix ? (
            <Btn href={sansPrix.go}>{voir(sansPrix.marchand)}</Btn>
          ) : d.href ? (
            <Link className="btn btn-ligne" href={d.href}>
              Voir la fiche
            </Link>
          ) : null}
          {(d.alerte || d.cmp !== false) && (
            <div className="actions-sec">
              {d.alerte && <AlerteMini href={d.alerte} />}
              {d.cmp !== false && (
                <label className="act-mini cmp">
                  <input type="checkbox" value={d.id} data-nom={d.nom} />
                  <span className="case" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  Comparer
                </label>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
