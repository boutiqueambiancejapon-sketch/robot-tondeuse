/**
 * Blocs visuels du corps des guides du gabarit C (07/12/2026, « jamais de pavé ») : bande numérotée par H2, encadré de
 * calcul, carte produit, carrousel de cartes, graphe SVG et encadré « À retenir ». Insérés par lib/gc/rythme.ts ou
 * écrits à la main dans le MDX. Tout est rendu côté serveur ; couleurs par variables du thème seulement.
 */
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { euros, noteFr, produitsA, type ProduitA } from '@/lib/ga/donnees'
import { carteProduit, photos } from '@/lib/gc/cartes'
import { produitsLies, valeurNum } from '@/lib/gc/rythme'
import { avecPrix, chez, offresV2, releveTxt, voir } from '@/lib/gc/v2'
import type { FichesSite } from '@/niches/types'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { lienAlertePrix } from '@/lib/server/alertes/produits'
import { siteActif } from '@/niches'
import { Carte } from './Carte'
import { profilDeFiches } from '@/lib/gc/profil'
import { CalculImage, type ModeleCalcul } from './CalculImage'
import { insecables } from '@/lib/gc/insecables'
import { AlerteMini } from './AlerteMini'
import { fx } from '@/lib/i18n/langue'

export function Bande({ n, children }: { n?: string; children: ReactNode }) {
  const i = Number(n) || 1
  return (
    <section className={`g-bande g-bande-${i % 2 ? 'a' : 'b'}`}>
      <span className="g-num" aria-hidden="true">
        {String(i).padStart(2, '0')}
      </span>
      {children}
    </section>
  )
}

export function Formule({ children }: { children: ReactNode }) {
  return (
    <div className="g-formule">
      <p className="g-eti">Le calcul, étape par étape</p>
      <ol className="etapes">{children}</ol>
    </div>
  )
}

export function Etape({ formule, resultat, children }: { formule?: string; resultat?: string; children?: ReactNode }) {
  return (
    <li>
      <span className="g-f-txt">
        {formule && <b className="g-f-formule">{formule}</b>}
        {children && <span className="g-f-detail">{children}</span>}
      </span>
      {resultat && <strong className="g-f-res">{resultat}</strong>}
    </li>
  )
}

export function ARetenir({ children }: { children: ReactNode }) {
  return (
    <aside className="g-retenir" aria-label="À retenir">
      <p className="g-eti">À retenir</p>
      {children}
    </aside>
  )
}

const trouve = (f: FichesSite, ids: string) => {
  const tous = produitsA(f)
  return ids
    .split(',')
    .map((id) => tous.find((x) => x.p.id === id.trim()))
    .filter((x): x is ProduitA => Boolean(x))
}

/**
 * Carte produit d'un guide : photo, note, prix du jour daté, bouton marchand (/go/) et lien « Alerte prix » vers la fiche.
 * `reco` (CRO, 08/12/2026) : encart du modèle conseillé, posé dans le premier tiers du guide (lib/gc/rythme.ts).
 */
export function CarteGuide({ f, id, reco }: { f: FichesSite; id?: string; reco?: string }) {
  const x = id ? trouve(f, id)[0] : undefined
  if (!x) return null
  return <CarteModele f={f} x={x} reco={reco} />
}

/** Même carte, pour un modèle déjà choisi (une liste par taille passe son prix dans cette taille). */
export function CarteModele({ f, x, reco }: { f: FichesSite; x: ProduitA; reco?: string }) {
  const offres = offresV2(f, x.p)
  const b = avecPrix(offres)[0]
  const lien = b ?? (x.p.horsVente ? undefined : offres[0])
  const img = photos(x)[0]
  const alerte = lienAlertePrix(x.p.id, x.href, alertesOuvertes())
  const carte = (
    <div className={reco ? 'g-carte g-carte-reco' : 'g-carte'}>
      <Link className="g-carte-photo" href={x.href} tabIndex={-1} aria-hidden="true">
        {img ? <Image src={img.src} alt={img.credit ? x.nom : ''} width={reco ? 220 : 160} height={reco ? 165 : 120} loading="lazy" unoptimized /> : (profilDeFiches(f).visuel?.(x.p) ?? null)}
        {img?.credit ? <span className="photo-credit">Photo : {img.source}</span> : null}
      </Link>
      <div className="g-carte-corps">
        <Link className="g-carte-nom" href={x.href}>
          {x.nom}
        </Link>
        {x.note.note !== null ? <span className="g-carte-note">{`${noteFr(x.note.note)}/10 au barème`}</span> : f.bareme.criteres.length ? <span className="g-carte-note">Pas de note</span> : null}
        {b ? (
          <span className="g-carte-prix">
            <strong>{euros(b.prix as number)}</strong> {chez(b.marchand)}, {releveTxt(b)}
          </span>
        ) : null}
        <span className="g-carte-actions">
          {lien && (
            <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={lien.go}>
              {/* Nom de marchand long (« Mon Lit Cabane », 10/12/2026) : le bouton sortait de la carte à 390 px ; la ligne de
                  prix juste au-dessus nomme déjà le marchand. */}
              {b && b.marchand === lien.marchand && lien.marchand.length > 12 ? fx('Voir l’offre', 'Bekijk het aanbod') : voir(lien.marchand)}
            </a>
          )}
          {alerte && <AlerteMini href={alerte} />}
        </span>
      </div>
    </div>
  )
  if (!reco) return carte
  return (
    <aside className="g-reco" aria-label={fx('Modèle conseillé pour ce guide', 'Aanbevolen model voor deze gids')}>
      <p className="g-eti">{reco}</p>
      {carte}
    </aside>
  )
}

/**
 * Fin de guide (CRO, 08/12/2026) : les 3 modèles notés avec prix du jour les plus proches du sujet (produits du
 * frontmatter d'abord), le lien vers le hub qui va avec, et l'envoi de ces 3 modèles par e-mail (si les alertes sont ouvertes).
 */
export function TroisModeles({ f, ids = [], hub, titre, formulaire }: { f: FichesSite; ids?: string[]; hub?: { href: string; texte: string } | null; titre: string; formulaire?: ReactNode }) {
  const xs = troisDe(f, ids)
  if (xs.length < 3) return null
  return (
    <section className="g-trois" id="trois-modeles" aria-labelledby="trois-modeles-titre">
      <h2 id="trois-modeles-titre">{insecables(titre)}</h2>
      <p className="g-trois-intro">Notés sur le même barème que le classement, avec le prix relevé le plus bas du jour.</p>
      <div className="g-trois-liste">
        {xs.map((x) => (
          <CarteGuide key={x.p.id} f={f} id={x.p.id} />
        ))}
      </div>
      {hub ? (
        <p className="g-trois-hub">
          <Link className="btn btn-ligne" href={hub.href}>
            Voir {hub.texte}
          </Link>
        </p>
      ) : null}
      {formulaire}
    </section>
  )
}

/** Ids des 3 modèles de fin de guide (même règle que TroisModeles), pour la cible « selection:… » du formulaire. */
export const idsTroisModeles = (f: FichesSite, ids: string[] = []) => troisDe(f, ids).map((x) => x.p.id)

/** Les 3 modèles notés avec prix du jour : ceux cités par le guide d'abord, complétés par la catégorie, rangés par note. */
function troisDe(f: FichesSite, ids: string[] = []): ProduitA[] {
  return produitsLies(f, ids, 12)
    .filter((x) => x.note.note !== null && avecPrix(offresV2(f, x.p))[0])
    .slice(0, 3)
    .sort((a, b) => (b.note.note as number) - (a.note.note as number))
}

export function CarrouselGuide({ f, ids }: { f: FichesSite; ids?: string }) {
  const xs = ids ? trouve(f, ids) : []
  if (xs.length < 3) return null
  return (
    <div className="g-carrousel">
      <p className="g-eti">{fx('Les modèles liés à ce guide', 'De modellen bij deze gids')}</p>
      <div className="g-defile" role="list">
        {xs.map((x) => (
          <div role="listitem" key={x.p.id}>
            <Carte d={{ ...carteProduit(f, x), cmp: false }} />
          </div>
        ))}
      </div>
    </div>
  )
}

const jj = (d: string) => d.split('-').reverse().join('/')
const periode = (l: string[]) => (!l.length ? '' : l[0] === l[l.length - 1] ? `, fiches lues le ${jj(l[0])}` : `, fiches lues entre le ${jj(l[0])} et le ${jj(l[l.length - 1])}`)
const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })

export function GrapheGuide({ f, champ, ids }: { f: FichesSite; champ?: string; ids?: string }) {
  const c = f.caracteristiques.find((x) => x.id === champ)
  if (!c || !ids) return null
  const norme = f.caracteristiques.some((x) => x.id === `${c.id}_norme`)
  const rangs = trouve(f, ids)
    .map((x) => ({ x, v: valeurNum(x, c.id) }))
    .filter((r): r is { x: ProduitA; v: number } => r.v !== null)
    .sort((a, b) => b.v - a.v)
    .slice(0, 8)
  if (rangs.length < 3) return null
  const max = Math.max(...rangs.map((r) => r.v))
  const L = 340
  const H = 16 + rangs.length * 40
  const lus = rangs.flatMap((r) => r.x.p.sources.map((s) => s.lu_le)).filter(Boolean).sort()
  return (
    <figure className="g-graphe">
      <figcaption className="g-eti">
        {c.label}
        {c.unite ? ` (${c.unite})` : ''}, selon les fiches officielles
      </figcaption>
      <svg viewBox={`0 0 ${L} ${H}`} role="img" aria-label={`${c.label} : ${rangs.map((r) => `${r.x.nom} ${nf.format(r.v)}`).join(', ')}`}>
        {rangs.map((r, i) => {
          const y = 14 + i * 40
          const w = Math.max(4, (r.v / max) * (L - 80))
          const n = norme ? r.x.p.caracteristiques[`${c.id}_norme`] : null
          return (
            <g key={r.x.p.id}>
              <text x="0" y={y} className="g-gr-nom">
                {r.x.nom}
                {typeof n === 'string' && n ? ` (${n})` : ''}
              </text>
              <rect x="0" y={y + 6} width={w} height="14" rx="3" className={i === 0 ? 'g-gr-barre g-gr-haut' : 'g-gr-barre'} />
              <text x={w + 6} y={y + 18} className="g-gr-val">
                {nf.format(r.v)}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="g-gr-source">Valeurs publiées par les fabricants{periode(lus)}.</p>
    </figure>
  )
}

/**
 * <GraphePrix ids="a,b" tailles="90x190,140x190,160x200" /> : prix relevés de chaque modèle dans chaque taille (champ
 * prix_tailles du catalogue, 09/12/2026). Une barre par couple modèle × taille publié ; rien si moins de 3 barres.
 */
export function GraphePrixGuide({ f, ids, tailles }: { f: FichesSite; ids?: string; tailles?: string }) {
  if (!ids || !tailles) return null
  const ts = tailles.split(',').map((t) => t.trim()).filter(Boolean)
  const xs = trouve(f, ids)
  const rangs = xs.flatMap((x) => ts.map((t) => ({ x, t, v: x.p.prix_tailles?.[t]?.prix ?? null }))).filter((r): r is { x: ProduitA; t: string; v: number } => r.v !== null)
  if (rangs.length < 3) return null
  const max = Math.max(...rangs.map((r) => r.v))
  const L = 340
  const H = 16 + rangs.length * 40
  const dates = xs.map((x) => avecPrix(offresV2(f, x.p))[0]?.date).filter((d): d is string => Boolean(d)).sort()
  const taille = (t: string) => t.replace('x', ' × ')
  return (
    <figure className="g-graphe">
      <figcaption className="g-eti">Prix selon la taille (€)</figcaption>
      <svg viewBox={`0 0 ${L} ${H}`} role="img" aria-label={`Prix selon la taille : ${rangs.map((r) => `${r.x.nom} ${taille(r.t)} ${euros(r.v)}`).join(', ')}`}>
        {rangs.map((r, i) => {
          const y = 14 + i * 40
          const w = Math.max(4, (r.v / max) * (L - 100))
          return (
            <g key={`${r.x.p.id}-${r.t}`}>
              <text x="0" y={y} className="g-gr-nom">
                {r.x.nom}, {taille(r.t)}
              </text>
              <rect x="0" y={y + 6} width={w} height="14" rx="3" className={r.v === Math.min(...rangs.map((z) => z.v)) ? 'g-gr-barre g-gr-haut' : 'g-gr-barre'} />
              <text x={w + 6} y={y + 18} className="g-gr-val">
                {euros(r.v)}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="g-gr-source">Prix relevés sur les fiches des marchands{dates.length ? `, ${dates[0] === dates[dates.length - 1] ? `le ${jj(dates[0].slice(0, 10))}` : `entre le ${jj(dates[0].slice(0, 10))} et le ${jj(dates[dates.length - 1].slice(0, 10))}`}` : ''}. La barre jaune est la moins chère.</p>
    </figure>
  )
}

/**
 * <CalculImage liens="/videoprojecteur-2-3-metres|2 à 3 m de recul,…" /> : calculateur distance ↔ taille d'image et les
 * 3 modèles notés qui conviennent (lead magnet outil, 07/12/2026). Modèles : fiches notées avec rapport publié et prix du
 * jour, rangés par note. Attributs en texte seulement (next-mdx-remote bloque les expressions).
 */
export function CalculImageGuide({ f, liens = '' }: { f: FichesSite; liens?: string }) {
  const ouvertes = alertesOuvertes()
  const nbr = (x: ProduitA, k: string) => (typeof x.p.caracteristiques[k] === 'number' ? (x.p.caracteristiques[k] as number) : null)
  const modeles: ModeleCalcul[] = produitsA(f)
    .filter((x) => x.note.note !== null && nbr(x, 'ratio_min'))
    .sort((a, b) => (b.note.note as number) - (a.note.note as number))
    .flatMap((x) => {
      const b = avecPrix(offresV2(f, x.p))[0]
      if (!b) return []
      const rmin = nbr(x, 'ratio_min') as number
      return [{ id: x.p.id, nom: x.nom, href: x.href, rmin, rmax: nbr(x, 'ratio_max') ?? rmin, note: `${noteFr(x.note.note as number)}/10 au barème`, prix: euros(b.prix as number), chez: chez(b.marchand), releve: releveTxt(b), go: b.go, voir: voir(b.marchand), img: photos(x)[0]?.src ?? null, alerte: lienAlertePrix(x.p.id, x.href, ouvertes) }]
    })
  const l = liens
    .split(',')
    .map((s) => s.split('|'))
    .filter((p) => p.length === 2 && p[0].startsWith('/'))
    .map(([href, texte]) => ({ href: href.trim(), texte: texte.trim() }))
  const e = siteActif.email
  return <CalculImage modeles={modeles} liens={l} email={ouvertes ? { site: e.expediteur, lettre: e.lettre } : null} />
}
