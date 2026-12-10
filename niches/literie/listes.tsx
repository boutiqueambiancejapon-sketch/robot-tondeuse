/**
 * Blocs de conversion des listes de Quel matelas choisir (components/gc/HubCro.tsx, demande du propriétaire du 08/12/2026) :
 * outil intégré selon la page (simulateur, règles de la HAS, règle de hauteur, tableau des essais), produits qui vont
 * avec (sommier sous le matelas, matelas dans le lit), colonnes du comparatif et badge du marchand repris tel quel.
 */
import Link from 'next/link'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import type { ListesC } from '@/lib/gc/profil'
import type { FichesSite, ProduitCatalogue } from '../types'
import { Simulateur, type MatelasSimu } from '@/components/literie/Simulateur'
import { TableauEssais } from '@/components/literie/TableauEssais'
import { AMBIANCE } from './ambiance'

const tx = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : null)
const nb = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)
const fam = (x: ProduitA) => String(x.p.caracteristiques.famille ?? '')
const pub = (x: ProduitA) => String(x.p.caracteristiques.public ?? '')
const majoritaire = (items: ProduitA[], k: (x: ProduitA) => string) => {
  const n = new Map<string, number>()
  items.forEach((x) => n.set(k(x), (n.get(k(x)) ?? 0) + 1))
  return [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''
}
const TYPES: Record<string, string> = { cabane: 'Cabane', superpose: 'Superposé', mezzanine: 'Mezzanine', sol: 'Au sol', evolutif: 'Évolutif', berceau: 'Berceau', cododo: 'Cododo', lit: 'Lit simple' }
const tailleDe = (slug: string) => slug.match(/(\d{2,3}x\d{2,3})/)?.[1] ?? null
const tTxt = (t: string) => t.replace('x', ' × ')

/** Le modèle vu dans une taille (même règle que lib/gc/donnees enTaille) ; null sans prix relevé dans cette taille. */
function enTaille(x: ProduitA, t: string): ProduitA | null {
  const v = x.p.prix_tailles?.[t]
  const o = x.p.offres?.[0]
  if (!v || !o) return null
  return { ...x, p: { ...x.p, prix_eur: null, prix_lu_le: null, offres: [{ ...o, prix: v.prix, detail: v.detail }] } }
}
const parNote = (a: ProduitA, b: ProduitA) => (b.note.note ?? -1) - (a.note.note ?? -1)

// Lits : l'essai ne compte que s'il couvre le lit (champ lit_essai, niches/literie/lits.ts).
const essai = (p: ProduitCatalogue) => (p.categorie === 'lits' && nb(p, 'lit_essai') === 0 ? 'échange du matelas seulement' : nb(p, 'essai_nuits') ? `${nb(p, 'essai_nuits')} nuits` : 'non publié')

/** Une photo d'ambiance par hub (DA finale) : bébé, enfant, lits superposés, sommiers, adulte par défaut. */
function photoHub(slug: string) {
  if (slug === 'lit-superpose' || slug === 'lit-mezzanine') return AMBIANCE.superpose
  if (slug === 'berceau-cododo') return AMBIANCE.bebeDort
  if (slug === 'lit-bebe') return AMBIANCE.nursery
  if (slug.includes('bebe')) return AMBIANCE.bebeLit
  if (slug === 'lit-cabane') return AMBIANCE.enfant
  if (slug.includes('enfant')) return AMBIANCE.enfant2
  if (slug.startsWith('sommier')) return AMBIANCE.chambre
  if (slug.includes('cote')) return AMBIANCE.cote
  if (slug.includes('160x200') || slug.includes('180x200')) return AMBIANCE.couple
  if (slug.includes('ferme')) return AMBIANCE.litLivre
  return AMBIANCE.matin
}

export function listesLiterie(matelasSimu: (f: FichesSite) => MatelasSimu[]): ListesC {
  return {
    photo: photoHub,
    trois: ({ slug, sujet }) => {
      if (slug.startsWith('sommier')) return `3 sommiers ${sujet === 'sommier' ? '' : sujet} à comparer`.replace(/\s{2,}/g, ' ')
      if (slug === 'berceau-cododo') return '3 berceaux et cododos à regarder en premier'
      if (slug === 'lit-superpose') return '3 lits superposés à regarder en premier'
      if (slug === 'lit-bebe-evolutif') return '3 lits bébé évolutifs à regarder en premier'
      if (slug.startsWith('lit')) return slug === 'lit-cabane' ? '3 lits cabanes à regarder en premier' : `3 lits ${sujet} à regarder en premier`
      if (slug === 'matelas-bebe' || slug === 'matelas-enfant') return `3 matelas ${sujet} à regarder en premier`
      return sujet.startsWith('pour') ? `3 matelas ${sujet}` : `3 matelas ${sujet} pour votre profil`.replace(/\s{2,}/g, ' ')
    },
    colonnes: (p) => {
      const f = p.caracteristiques.famille
      if (f === 'lit') {
        const d = tx(p, 'dimensions')?.split(', ') ?? []
        return [['Type', TYPES[String(p.caracteristiques.type_lit)] ?? 'Lit'], ['Tailles', d.length > 1 ? `${d.length}, de ${d[0]} à ${d[d.length - 1]}` : d[0] ?? '–'], ['Essai', essai(p)]]
      }
      if (f === 'sommier') return [['Type', tx(p, 'technologie')?.split(/[,(]/)[0]?.trim() ?? '–'], ['Garantie', nb(p, 'garantie_ans') ? `${nb(p, 'garantie_ans')} ans` : '–'], ['Essai', essai(p)]]
      const n = nb(p, 'fermete_echelle')
      return [['Fermeté', n !== null ? `${n}/10` : 'non placée'], ['Type', tx(p, 'technologie')?.split('(')[0]?.trim() ?? '–'], ['Essai', essai(p)]]
    },
    badgeMarchand: (p) => tx(p, 'badge_marchand'),
    essaiDe: (p) => (p.categorie === 'lits' ? nb(p, 'lit_essai') : nb(p, 'essai_nuits')),
    produit: (items) => {
      const m = majoritaire(items, fam)
      // Berceaux et cododo seuls (sous-hub de /lit-bebe) : « le meilleur berceau », pas « le meilleur lit ».
      if (m === 'lit' && items.length && items.every((x) => ['berceau', 'cododo'].includes(String(x.p.caracteristiques.type_lit)))) return ['berceau', 'berceaux']
      return m === 'lit' ? ['lit', 'lits'] : m === 'sommier' ? ['sommier', 'sommiers'] : ['matelas', 'matelas']
    },
    outil: ({ slug, f, items }) => {
      const famille = majoritaire(items, fam)
      const pour = majoritaire(items, pub)
      if (famille === 'matelas' && pour === 'adulte')
        return (
          <>
            <h2>Quelle fermeté pour vous ?</h2>
            <p>Entrez votre poids et votre position : le petit squelette montre votre colonne, et la zone conseillée s’allume sur l’échelle commune. Les matelas de cette liste y sont placés.</p>
            <Simulateur matelas={matelasSimu(f)} classement={`/${slug || 'meilleur-matelas'}`} />
          </>
        )
      if (pour === 'bebe')
        return (
          <>
            <h2>Les règles de couchage de bébé, en 4 points</h2>
            <ul className="puces">
              <li>Sur le dos, à chaque sommeil, dans un lit à barreaux (HAS, fiche validée le 5 février 2020).</li>
              <li>Un matelas ferme, à la taille exacte du lit, drap-housse bien fixé (Santé publique France, 5 décembre 2024).</li>
              <li>Rien dans le lit : ni oreiller, ni couette, ni couverture, ni tour de lit ; une turbulette à sa taille.</li>
              <li>Chambre à 18-20 °C, lit dans la chambre des parents au moins les 6 premiers mois.</li>
            </ul>
            <p>
              <Link href="/guides/couchage-bebe-matelas-securite">Lire le guide du couchage de bébé, sources à l’appui</Link>
            </p>
          </>
        )
      if (famille === 'lit' && pour === 'enfant')
        return (
          <>
            <h2>Quelle hauteur de lit selon l’âge ?</h2>
            <ul className="puces">
              <li>Couchage à 60 cm du sol ou plus : pas avant 6 ans (décret 95-949, modifié en 1999). Le lit doit le dire.</li>
              <li>Lit cabane au sol ou à 20 cm : hors de ce décret ; l’enfant monte et descend seul.</li>
              <li>Matelas à la taille exacte du sommier, au centimètre : pas de vide où coincer un pied ou une main.</li>
            </ul>
            <p>
              <Link href="/guides/lit-hauteur-lit-cabane-age">Lit superposé, lit haut ou lit cabane : à partir de quel âge ?</Link>
            </p>
          </>
        )
      return (
        <>
          <h2>Essai, retour et garantie : les promesses de chaque marchand</h2>
          <TableauEssais />
        </>
      )
    },
    complement: ({ slug, f, items }) => {
      const tous = produitsA(f)
      const famille = majoritaire(items, fam)
      const pour = majoritaire(items, pub)
      const t = tailleDe(slug)
      if (famille === 'matelas' && pour === 'adulte') {
        const s = tous.filter((x) => fam(x) === 'sommier')
        const l = (t ? s.map((x) => enTaille(x, t)).filter((x): x is ProduitA => x !== null) : s).sort(parNote)
        return { titre: t ? `Le sommier qui va avec, en ${tTxt(t)}` : 'Le sommier qui va avec', texte: `Un sommier usé fait vieillir un matelas neuf. ${t ? `Prix relevés en ${tTxt(t)}, la taille de cette page.` : 'Prix dans la taille indiquée sur chaque carte.'}`, items: l, href: t && ['140x190', '160x200'].includes(t) ? `/sommier-${t}` : '/sommier' }
      }
      if (famille === 'sommier') {
        const m = tous.filter((x) => fam(x) === 'matelas' && pub(x) === 'adulte')
        const l = (t ? m.map((x) => enTaille(x, t)).filter((x): x is ProduitA => x !== null) : m).sort(parNote)
        return { titre: t ? `Le matelas à poser dessus, en ${tTxt(t)}` : 'Le matelas à poser dessus', texte: 'Même taille que le sommier, au centimètre. La fermeté se choisit avec le simulateur.', items: l, href: t ? `/matelas-${t}` : '/meilleur-matelas' }
      }
      if (famille === 'lit' && pour === 'enfant') return { titre: 'Le matelas du lit, vendu à part', texte: 'Les lits enfant se vendent sans matelas. Prenez-le à la taille exacte du sommier.', items: tous.filter((x) => fam(x) === 'matelas' && pub(x) === 'enfant').sort(parNote), href: '/matelas-enfant' }
      if (famille === 'lit' && pour === 'bebe') return { titre: 'Le matelas bébé qui va avec', texte: 'Ferme et à la taille exacte du lit : 60 × 120 ou 70 × 140.', items: tous.filter((x) => fam(x) === 'matelas' && pub(x) === 'bebe').sort(parNote), href: '/matelas-bebe' }
      if (famille === 'matelas' && pour === 'bebe') return { titre: 'Le lit qui va avec', texte: 'Lits à barreaux, évolutifs et berceaux, avec le prix relevé chez le marchand.', items: tous.filter((x) => fam(x) === 'lit' && pub(x) === 'bebe' && ['lit', 'evolutif'].includes(String(x.p.caracteristiques.type_lit))).sort(parNote), href: '/lit-bebe' }
      if (famille === 'matelas' && pour === 'enfant') return { titre: 'Le lit qui va avec', texte: 'Lits cabanes, au sol ou à tiroir, avec le prix relevé chez le marchand.', items: tous.filter((x) => fam(x) === 'lit' && x.p.caracteristiques.type_lit === 'cabane').sort((a, b) => (a.p.offres?.[0]?.prix ?? 0) - (b.p.offres?.[0]?.prix ?? 0)), href: '/lit-cabane' }
      return null
    },
  }
}
