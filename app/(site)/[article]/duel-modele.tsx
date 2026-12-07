/**
 * Duel du gabarit commun servi sous /<a>-vs-<b> (lib/modele/duel.ts), pour les sites dont le dossier porte des fiches.
 * Quel Robot Tondeuse n'en a pas : ses duels restent ses articles MDX (bloc DuelArticle), aucune adresse ne change.
 */
import { avecSite } from '@/lib/gc/titres'
import type { Metadata } from 'next'
import { Duel } from '@/components/v2/gabarits/Duel'
import { adresseClassement } from '@/lib/modele/classement'
import { adresseDuel, donneesDuel, duelDuSlug, pairesDuel } from '@/lib/modele/duel'
import { nomProduit } from '@/lib/modele/fiche'
import { siteActif } from '@/niches'
import { niche } from '@/niche.config'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`

export const slugsDuel = (): string[] => pairesDuel(siteActif.fiches).map(([a, b]) => adresseDuel(a, b).slice(1))
export const estDuel = (slug: string) => duelDuSlug(slug, siteActif.fiches) !== null

function titre(slug: string) {
  const p = duelDuSlug(slug, siteActif.fiches)
  return p ? `${nomProduit(p[0])} ou ${nomProduit(p[1])} : lequel choisir ?` : ''
}

export function metaDuel(slug: string): Metadata {
  if (!estDuel(slug)) return {}
  return {
    title: { absolute: avecSite(titre(slug), niche.siteName) },
    description: `${titre(slug)} Verdict chiffré, radar côte à côte et seules différences, d’après les caractéristiques publiées.`,
    alternates: { canonical: `${SITE_URL}/${slug}` },
  }
}

export function PageDuel({ slug }: { slug: string }) {
  const f = siteActif.fiches
  const p = duelDuSlug(slug, f)
  if (!f || !p) return null
  const d = donneesDuel(f, p[0], p[1])
  const label = niche.categories.find((c) => c.slug === d.categorie)?.label ?? d.categorie
  return (
    <Duel
      d={d}
      titre={titre(slug)}
      crumbs={[{ href: '/', label: 'Accueil' }, { label }, { label: 'Duels' }]}
      autres={{ href: adresseClassement(d.categorie), label: `Voir le classement complet des ${niche.entities}` }}
    />
  )
}
