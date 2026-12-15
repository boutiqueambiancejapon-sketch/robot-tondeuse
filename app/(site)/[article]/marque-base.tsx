/**
 * Pages « Robot tondeuse <marque> : avis et gamme » servies depuis la base sous /robot-tondeuse-<marque>
 * (lib/marques-base.ts, lots de data/marques-lots.json). Moins de 3 robots notés : noindex.
 */
import type { Metadata } from 'next'
import { MarqueBase, type DonneesMarque } from '@/components/v2/marque-base/MarqueBase'
import { texteGuidage, type RobotBase } from '@/lib/avis-base'
import { BASE, hrefRobot } from '@/lib/server/avis-base'
import { marqueDe } from '@/lib/server/marques-base'
import { dateModifMarque, faceAuMarche, gamme, lotDeMarque, marqueIndexable, meilleur, parTranche, sourcesMarque } from '@/lib/marques-base'
import { descriptionMarque, mauvaisChoixMarque, questionsMarque, reponse, titreMarque } from '@/lib/marques-base-texte'
import { ficheNote } from '@/lib/fiche-note'
import { noteFr, noteObjective } from '@/lib/note-objective'
import { concurrentsParDefaut, nomRobot } from '@/lib/radar'
import { produitGabarit } from '@/lib/server/photos-produits'
import { mieuxEtMoinsCher, pointsRobots, sourcePrix } from '@/lib/carte-marche-robots'
import { niche } from '@/niche.config'
import { metaMarqueQrt } from '@/lib/metas-qrt'

export { estMarqueBase, slugsMarqueBase } from '@/lib/server/marques-base'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
const note = (r: RobotBase) => {
  const n = noteObjective(r).note
  return n === null ? '—' : `${noteFr(n)}/10`
}

export function metaMarqueBase(slug: string): Metadata {
  const m = marqueDe(slug)
  if (!m) return {}
  const l = gamme(m, BASE)
  // Titre 60-70 et description 150-160 calculés (lib/metas-qrt.ts, 15/12/2026) ; repli sur les anciens.
  const auto = metaMarqueQrt(m, l)
  const titre = auto?.titre ?? titreMarque(m, l.length)
  const description = auto?.description ?? descriptionMarque(m, l)
  return {
    title: { absolute: titre },
    description,
    alternates: { canonical: `${SITE_URL}/${slug}` },
    ...(marqueIndexable(l).ok ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: titre, description, url: `${SITE_URL}/${slug}`, siteName: niche.siteName, type: 'article' },
  }
}

function donnees(m: string): DonneesMarque {
  const l = gamme(m, BASE)
  const publie = lotDeMarque(m)?.publie_le ?? ''
  const ecarts = faceAuMarche(l, BASE)
  const top = meilleur(l)
  const autres = BASE.filter((r) => r.marque !== m)
  const rivaux = top ? (concurrentsParDefaut(top, autres, 3) as RobotBase[]) : []
  const avecOffres = l
    .map((r) => ({ r, offres: ficheNote(r, BASE).offres }))
    .filter((x) => x.offres.length)
    .sort((a, b) => (noteObjective(b.r).note ?? 0) - (noteObjective(a.r).note ?? 0))
  return {
    marque: m,
    titre: titreMarque(m, l.length),
    publie,
    modifie: dateModifMarque(l, publie),
    reponse: reponse(m, l),
    lignes: l.map((r) => ({
      id: r.id,
      nom: r.modele,
      href: hrefRobot(r.id),
      surface: r.surface_m2 ? `${nf.format(r.surface_m2)} m²` : '—',
      pente: r.pente_pct ? `${r.pente_pct} %` : '—',
      guidage: texteGuidage(r.guidage),
      prix: r.prix_eur ? `${nf.format(r.prix_eur)} €` : 'non publié',
      note: note(r),
    })),
    carte: { points: pointsRobots(l, BASE, { etiquettes: mieuxEtMoinsCher(l), href: hrefRobot }), source: sourcePrix(l) },
    ecarts,
    tranches: parTranche(l).map((t) => ({
      label: t.tranche.label,
      nombre: t.nombre,
      meilleur: t.meilleur ? { nom: nomRobot(t.meilleur), href: hrefRobot(t.meilleur.id), detail: `${note(t.meilleur)}, ${nf.format(t.meilleur.prix_eur ?? 0)} €` } : null,
      moinsCher: t.moinsCher && t.moinsCher.id !== t.meilleur?.id ? `${nomRobot(t.moinsCher)} à ${nf.format(t.moinsCher.prix_eur ?? 0)} €` : null,
    })),
    offres: avecOffres.slice(0, 4).map((x) => ({ nom: nomRobot(x.r), offres: x.offres.map((o) => ({ marchand: o.marchand, url: o.url, prix: o.prix, date: o.date })) })),
    horsStock: l.filter((r) => !avecOffres.some((x) => x.r.id === r.id)).map((r) => r.modele),
    mauvais: mauvaisChoixMarque(m, l),
    rivaux: rivaux.map((x) => {
      const brut = x.prix_eur && top?.prix_eur ? Math.round(x.prix_eur - top.prix_eur) : null
      // Moins de 10 € d'écart : rien à gagner ni à perdre sur le prix.
      const ecart = brut !== null && Math.abs(brut) >= 10 ? brut : null
      return {
        produit: produitGabarit(x, hrefRobot(x.id)),
        gain: ecart !== null && ecart < 0 ? `${nf.format(-ecart)} € moins cher (prix public)` : undefined,
        perte: ecart !== null && ecart > 0 ? `${nf.format(ecart)} € plus cher (prix public)` : undefined,
      }
    }),
    rivauxDe: top ? nomRobot(top) : null,
    sources: sourcesMarque(l).map((s) => (s.site === 'awin.com' ? { ...s, site: 'flux marchand Awin' } : s)),
    faq: questionsMarque(m, l, ecarts, rivaux),
  }
}

export function PageMarqueBase({ slug }: { slug: string }) {
  const m = marqueDe(slug)
  if (!m) return null
  const d = donnees(m)
  const url = `${SITE_URL}/${slug}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: d.titre,
      description: descriptionMarque(m, gamme(m, BASE)),
      datePublished: d.publie,
      dateModified: d.modifie,
      url,
      author: { '@type': 'Person', name: niche.author.name, url: `${SITE_URL}/auteurs/${niche.author.slug}` },
      publisher: { '@type': 'Organization', name: niche.siteName, url: SITE_URL },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Gamme ${m}`,
      itemListElement: d.lignes.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: `${m} ${x.nom}`, ...(x.href ? { url: `${SITE_URL}${x.href}` } : {}) })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Marques', item: `${SITE_URL}/marques` },
        { '@type': 'ListItem', position: 3, name: d.titre, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]
  return (
    <>
      {jsonLd.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <MarqueBase d={d} />
    </>
  )
}
