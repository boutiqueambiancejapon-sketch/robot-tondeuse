/**
 * Pages « Avis <modèle> » servies depuis la base sous /avis-<id> (lib/avis-base.ts, lots de data/avis-lots.json).
 * Seulement les robots publiés dans un lot et sans avis MDX ; une fiche trop maigre reste en noindex.
 */
import type { Metadata } from 'next'
import { AvisBase, type DonneesAvis } from '@/components/v2/avis-base/AvisBase'
import { caracteristiques, dateModif, descriptionAvis, descriptionGamme, indexable, lotDe, titreAvis, titreGamme, type RobotBase } from '@/lib/avis-base'
import { BlocAccessoires } from '@/components/accessoires/BlocAccessoires'
import { BASE, gammeDe, hrefRobot, robotDe, type GammeServie } from '@/lib/server/avis-base'
import { forcesLimites, mauvaisChoix, questions } from '@/lib/avis-base-texte'
import { questionsGamme } from '@/lib/avis-gamme-texte'
import { amazonHorsStock, ficheNote } from '@/lib/fiche-note'
import { jsonLdProduit } from '@/lib/jsonld-produit'
import { concurrentsParDefaut } from '@/lib/radar'
import { produitGabarit } from '@/lib/server/photos-produits'
import { hrefMarqueIndexable } from '@/lib/server/marques-base'
import { niche } from '@/niche.config'
import { metaFicheQrt, metaGammeQrt } from '@/lib/metas-qrt'

export { estAvisBase, slugsAvisBase } from '@/lib/server/avis-base'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

export function metaAvisBase(slug: string): Metadata {
  const r = robotDe(slug)
  if (!r) return {}
  const g = gammeDe(slug)
  // Titres 60-70 et descriptions 150-160 calculés (lib/metas-qrt.ts, 15/12/2026) ; repli sur les anciens sans forme utilisable.
  const auto = g ? metaGammeQrt(g) : metaFicheQrt(r)
  const titre = auto?.titre ?? (g ? titreGamme(g.nom, g.robots) : titreAvis(r))
  const description = auto?.description ?? (g ? descriptionGamme(g.nom, g.robots) : descriptionAvis(r))
  return {
    title: { absolute: titre },
    description,
    alternates: { canonical: `${SITE_URL}/${slug}` },
    ...(indexable(r, BASE).ok ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: titre, description, url: `${SITE_URL}/${slug}`, siteName: niche.siteName, type: 'article' },
  }
}

function donnees(r: RobotBase, g: GammeServie | null): DonneesAvis {
  const publie = g?.publie_le ?? lotDe(r.id)?.publie_le ?? r.prix_lu_le ?? ''
  const fiche = ficheNote(r, BASE)
  // Rivaux hors de la gamme : une autre version du même robot n'est pas une alternative.
  const rivaux = (concurrentsParDefaut(r, BASE, 6) as RobotBase[]).filter((x) => !g?.ids.includes(x.id)).slice(0, 3)
  const amazon = r.asin ? `https://www.amazon.fr/dp/${r.asin}` : `https://www.amazon.fr/s?k=${encodeURIComponent(fiche.nom)}`
  // Une seule ligne Amazon : celle de la fiche (avec son relevé) si elle existe, sinon la page ou la recherche Amazon.
  const autres = fiche.offres.map((o) => ({ marchand: o.marchand, url: o.url, prix: o.prix, date: o.date }))
  // Amazon hors stock depuis 7 relevés : aucune ligne Amazon (« hors stock » si aucun autre marchand).
  const offres = autres.some((o) => o.marchand === 'Amazon') || amazonHorsStock(r) ? autres : [{ marchand: 'Amazon', url: amazon }, ...autres]
  const { forces, limites } = forcesLimites(r, BASE)
  return {
    robot: r,
    gamme: g ? { slug: `avis-${g.id}`, nom: g.nom, robots: g.robots } : null,
    titre: g ? titreGamme(g.nom, g.robots) : titreAvis(r),
    publie,
    modifie: (g?.robots ?? [r]).map((x) => dateModif(x, publie)).sort().at(-1) as string,
    photo: produitGabarit(r),
    fiche,
    offres,
    specs: caracteristiques(r),
    forces,
    limites,
    mauvais: mauvaisChoix(r),
    hrefMarque: hrefMarqueIndexable(r.marque),
    alternatives: rivaux.map((x) => {
      const ecart = x.prix_eur && r.prix_eur ? x.prix_eur - r.prix_eur : null
      const nf = new Intl.NumberFormat('fr-FR')
      return {
        produit: produitGabarit(x, hrefRobot(x.id)),
        gain: ecart !== null && ecart < 0 ? `${nf.format(-ecart)} € moins cher (prix public)` : undefined,
        perte: ecart !== null && ecart > 0 ? `${nf.format(ecart)} € plus cher (prix public)` : undefined,
      }
    }),
    faq: [...(g ? questionsGamme(g.nom, g.robots) : []), ...questions(r, rivaux.slice(0, 2))],
  }
}

export function PageAvisBase({ slug }: { slug: string }) {
  const r = robotDe(slug)
  if (!r) return null
  const g = gammeDe(slug)
  const d = donnees(r, g)
  const url = `${SITE_URL}/${slug}`
  const auteur = { nom: niche.author.name, url: `${SITE_URL}/auteurs/${niche.author.slug}` }
  const image = d.photo.photo ? (d.photo.photo.src.startsWith('/') ? `${SITE_URL}${d.photo.photo.src}` : d.photo.photo.src) : undefined
  const jsonLd = [
    ...jsonLdProduit(d.fiche, { url, titre: d.titre, description: g ? descriptionGamme(g.nom, g.robots) : descriptionAvis(r), publie: d.publie, modifie: d.modifie, image, site: { nom: niche.siteName, url: SITE_URL }, auteur }),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Marques', item: `${SITE_URL}/marques` },
        ...(d.hrefMarque ? [{ '@type': 'ListItem', position: 3, name: r.marque, item: `${SITE_URL}${d.hrefMarque}` }] : []),
        { '@type': 'ListItem', position: d.hrefMarque ? 4 : 3, name: d.titre, item: url },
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
      <AvisBase d={d} />
      <div className="acc-page acc-apres">
        <BlocAccessoires id={r.id} />
      </div>
    </>
  )
}
