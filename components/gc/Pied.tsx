/**
 * Pied de page du gabarit C, aligné sur le moteur (propriétaire, 05/12/2026 : « on a créé un moteur, c'est pas pour
 * rien »). Liens principaux et légaux : FOOTER_V2 du site (niches/<site>/menu.ts), comme le pied commun. Colonnes
 * « Par usage », « Par recul » et « Marques » : calculées depuis le catalogue, comme le panneau « Choisir par critère ».
 */
import Link from 'next/link'
import type { FichesSite } from '@/niches/types'
import { FOOTER_V2 } from '@site-actif/menu'
import { pagePrixC } from '@/lib/gc/prix'
import { pagesAccessoires } from '@/lib/accessoires/pages'
import { adresseMarqueC, budgetsIndexables, lienBudgetC, marquesServiesC, reculsServis, usagesServis, usageIndexable } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { heureFr, jourFr } from '@/lib/gc/v2'
import { Mascotte } from './Mascotte'
import { profilC } from '@/lib/gc/profil'
import { guidesC, promosC, themesC } from './routes'
import { enSaisonBF, jourReference } from '@/lib/gc/promos'
import { insecables } from '@/lib/gc/insecables'
import { fx } from '@/lib/i18n/langue'
import { GUIDES, NOM_GUIDES } from '@/lib/gc/adresse-guides'

const MAX_MARQUES = 8

function Colonne({ titre, liens }: { titre: string; liens: { href: string; label: string }[] }) {
  if (!liens.length) return null
  return (
    <nav aria-label={titre}>
      <h2>{insecables(titre)}</h2>
      <ul className="pied-liste">
        {liens.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Colonne « Promos » (11/12/2026) : promos par marque, Black Friday, idée cadeau ; Black Friday en tête de septembre au Cyber Monday. */
function liensPromosPied(c: SiteC, f: FichesSite) {
  const ps = promosC().filter((p) => p.indexable && p.type !== 'bf-marque')
  const label = (p: (typeof ps)[number]) => (p.type === 'promo' ? `Promo ${p.marque!.nom}` : p.type === 'bf' ? 'Black Friday' : 'Idée cadeau')
  const saison = enSaisonBF(jourReference(f))
  if (!c.promos) return []
  return [...ps].sort((a, b) => (saison ? Number(b.type === 'bf') - Number(a.type === 'bf') : 0)).map((p) => ({ href: `/${p.slug}`, label: label(p) }))
}

export function PiedC({ c, f }: { c: SiteC; f: FichesSite }) {
  const prix = pagePrixC(c, f)
  // Lien « Guides » de FOOTER_V2 : seulement quand le site a au moins un guide publié (niches/<site>/articles).
  const parBudget = new Set(budgetsIndexables(c, f).map((u) => `/${u.slug}`))
  const choisir = FOOTER_V2.filter((l) => !/mentions|confidentialit/.test(l.href) && (l.href !== `/${GUIDES}` || guidesC().length > 0 || themesC().length > 0))
    .map((l) => lienBudgetC(c, f, l))
    .filter((l): l is NonNullable<typeof l> => l !== null && !parBudget.has(l.href))
  const rel = Object.entries(f.heures ?? {})
    .filter(([m]) => m !== 'Cdiscount')
    .map(([m, iso]) => fx(`${m} le ${jourFr(iso)} à ${heureFr(iso)}`, `${m} op ${jourFr(iso)} om ${heureFr(iso)}`))
  const usages = [...usagesServis(c, f).filter((u) => usageIndexable(f, u)).map((u) => ({ href: `/${u.slug}`, label: u.court })), ...reculsServis(c, f).map((r) => ({ href: `/${r.slug}`, label: `Recul : ${r.court}` }))]
  const marques = marquesServiesC(c, f)
    .filter((m) => m.notes)
    .sort((a, b) => b.notes - a.notes)
    .slice(0, MAX_MARQUES)
    .map((m) => ({ href: adresseMarqueC(c, m.id), label: m.nom }))
  return (
    <footer className="pied">
      <div className="wrap">
        <Link className="logo" href="/">
          <Mascotte />
          <span>
            {c.logo[0]}
            <b>{c.logo[1]}</b>
            {c.logo[2]}
          </span>
        </Link>
        <div className="pied-cols">
          <Colonne titre={fx('Choisir', 'Kiezen')} liens={choisir} />
          <Colonne titre={profilC().titreUsages} liens={usages} />
          <Colonne titre="Accessoires" liens={pagesAccessoires().filter((x) => x.indexable).map((x) => ({ href: `/${x.p.slug}`, label: x.p.court }))} />
          <Colonne titre="Par budget" liens={[...budgetsIndexables(c, f).map((u) => ({ href: `/${u.slug}`, label: u.court })), ...(prix?.indexable ? [{ href: `/${prix.slug}`, label: 'Les prix, type par type' }] : [])]} />
          <Colonne titre={fx('Marques', 'Merken')} liens={marques} />
          <Colonne titre="Promos" liens={liensPromosPied(c, f)} />
          <Colonne titre={NOM_GUIDES} liens={themesC().map((t) => ({ href: `/${GUIDES}/${t.t.slug}`, label: t.t.nom }))} />
        </div>
        <p>
          <strong>{fx('Liens partenaires.', 'Partnerlinks.')}</strong> {c.pied.texte}
        </p>
        <p>
          {rel.length ? fx(`Derniers relevés de prix : ${rel.join(', ')} ; ils changent souvent. `, `Laatste prijscontroles: ${rel.join(', ')}; prijzen veranderen vaak. `) : ''}{fx('Aucun modèle n’a été essayé par le site : les chiffres viennent des fiches des fabricants.', 'De site heeft geen enkel model zelf uitgeprobeerd: de cijfers komen van de fiches van de fabrikanten.')}
        </p>
        <nav className="pied-legal" aria-label={fx('Informations légales', 'Juridische informatie')}>
          {FOOTER_V2.filter((l) => /mentions|confidentialit/.test(l.href)).map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
