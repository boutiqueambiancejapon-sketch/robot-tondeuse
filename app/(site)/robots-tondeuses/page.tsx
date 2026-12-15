/**
 * /robots-tondeuses — page collection de tous les robots de la base (demande du propriétaire, 29/11/2026 : « comme une
 * page collection d'un e-commerce »). Cartes rendues par le serveur, filtrées et triées selon l'adresse (lisible sans
 * JavaScript). Adresse filtrée : noindex, sauf un filtre qui a déjà sa page publiée (adresse canonique vers elle).
 */
import { metaCollectionQrt } from '@/lib/metas-qrt'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageCollection } from '@/components/v2/collection/PageCollection'
import { comparer, filtresActifs, lireFiltres, pagePubliee } from '@/lib/collection-robots'
import { AXES, autresModeles, cartesRobots, groupes, pagesPubliees } from '@/lib/server/collection-robots'
import { AutresModeles } from '@/components/v2/collection/AutresModeles'
import { arbreChoix, questionsCollection } from '@/lib/server/collection-robots-texte'
import { CATALOGUE } from '@/lib/radar-fiche'
import { JardinCollection } from '@/components/v2/jardin/JardinCollection'
import { CarteMarcheCollection } from '@/components/v2/collection/CarteMarcheCollection'
import { pointsCollection } from '@/lib/server/collection-robots'
import { siteActif } from '@/niches'
import { niche } from '@/niche.config'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`
const ADRESSE = '/robots-tondeuses'
const DONNEES = `${ADRESSE}/donnees`

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

/** H1 court (2 à 3 lignes à 390 px, règle du design V2) ; le titre de l'onglet garde la formule du propriétaire. */
const h1 = (n: number) => `Comparez les ${n} robots tondeuses`
const titre = (n: number) => `Robots tondeuses : comparez les ${n} modèles`

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const f = lireFiltres(await searchParams, groupes())
  const n = cartesRobots().length
  const publiee = pagePubliee(f.choix, pagesPubliees())
  const filtree = filtresActifs(f) > 0 || f.tri !== 'note'
  // Titre 60-70 et description 150-160 calculés (lib/metas-qrt.ts, 15/12/2026).
  const auto = metaCollectionQrt(n)
  return {
    title: { absolute: auto?.titre ?? titre(n) },
    description: auto?.description ?? `Les ${n} robots tondeuses de notre base en un coup d’œil : note sur 10, radar, prix daté. Filtres par surface, budget, guidage, pente, marque et bruit.`,
    alternates: { canonical: `${SITE_URL}${publiee ?? ADRESSE}` },
    ...(filtree && !publiee ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: titre(n), url: `${SITE_URL}${ADRESSE}`, siteName: niche.siteName, type: 'website' },
  }
}

export default async function PageRobotsTondeuses({ searchParams }: Props) {
  // Page propre à Quel Robot Tondeuse ; le site modèle sert la sienne sous /<catégorie> (app/(site)/[article]/collection-modele.tsx).
  if (siteActif.id !== 'robot-tondeuse') notFound()
  const g = groupes()
  const f = lireFiltres(await searchParams, g)
  const cartes = cartesRobots()
  const triees = [...cartes].sort((a, b) => comparer(a.tri, b.tri, f.tri))
  const faq = questionsCollection(cartes)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Robots tondeuses', item: `${SITE_URL}${ADRESSE}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: titre(cartes.length),
      numberOfItems: cartes.length,
      itemListElement: triees.filter((c) => c.href).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.nom, url: `${SITE_URL}${c.href}` })),
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ]

  return (
    <main id="main-content" className="v2">
      {jsonLd.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <PageCollection
        h1={h1(cartes.length)}
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'Robots tondeuses' }]}
        intro={
          <p>
            Tous les robots de notre base, notés sur 10 avec le même barème public à partir des fiches des fabricants. Le site n’en a
            essayé aucun. Chaque prix porte sa date ; un robot introuvable chez nos marchands partenaires est marqué « hors stock ».
          </p>
        }
        adresse={ADRESSE}
        cartes={cartes}
        groupes={g}
        filtres={f}
        publiees={pagesPubliees()}
        axes={AXES}
        total={CATALOGUE.length}
        details={DONNEES}
        arbre={arbreChoix(cartes)}
        antiConseil="À éviter : choisir sur la seule surface annoncée. C’est un maximum en conditions favorables ; sur un jardin découpé en plusieurs zones ou en pente, le robot en couvre moins, gardez de la marge."
        faq={faq}
        jardin={<JardinCollection cible="cr-grille" />}
        autres={<AutresModeles modeles={autresModeles()} />}
        marche={<CarteMarcheCollection {...pointsCollection()} depart={f.choix} />}
      />
    </main>
  )
}
