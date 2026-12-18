/**
 * Profil gabarit C de Quel Robot Tondeuse (PRÉVERSION, mission du 18/12/2026, tasks/gabarit-c-qrt.md) : filtres surface,
 * guidage, pente et 4G ; chiffres des cartes ; accueil avec le robot qui tond le titre (consigne du propriétaire du
 * 15/11/2026 : on le garde) ; mascotte de QRT. Rien d'inventé : une valeur non publiée est dite non publiée.
 */
import Link from 'next/link'
import type { ProfilC } from '@/lib/gc/profil'
import type { ProduitCatalogue } from '../types'
import { LawnHero } from '@/components/v2/LawnHero'
import { Mascotte as MascotteQrt } from '@/components/v2/Mascotte'
import type { Pose } from '@/lib/mascotte'
import { classementA } from '@/lib/ga/donnees'

const nf = new Intl.NumberFormat('fr-FR')
const nb = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)
const tx = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : '')

const BUDGETS: [string, string][] = [['b1', 'Moins de 1 000 €'], ['b2', '1 000 à 1 500 €'], ['b3', '1 500 à 2 500 €'], ['b4', 'Plus de 2 500 €']]
const budget = (v: number | null) => (v === null ? '' : v < 1000 ? 'b1' : v < 1500 ? 'b2' : v < 2500 ? 'b3' : 'b4')

const SURFACES: [string, string][] = [['s1', 'Jusqu’à 600 m²'], ['s2', '600 à 1 500 m²'], ['s3', '1 500 à 3 000 m²'], ['s4', 'Plus de 3 000 m²']]
const surfaceCle = (p: ProduitCatalogue) => {
  const s = nb(p, 'surface_m2')
  return s === null ? '' : s <= 600 ? 's1' : s <= 1500 ? 's2' : s <= 3000 ? 's3' : 's4'
}
const GUIDAGES: [string, string][] = [['sansfil', 'Sans câble'], ['fil', 'Câble périphérique']]
const guidageCle = (p: ProduitCatalogue) => (!tx(p, 'guidage') ? '' : tx(p, 'guidage') === 'câble périphérique' ? 'fil' : 'sansfil')
const PLUS: [string, string][] = [['pente45', 'Pente de 45 % ou plus'], ['4g', '4G d’origine']]
const plus = (p: ProduitCatalogue) => [(nb(p, 'pente_pct') ?? 0) >= 45 ? 'pente45' : '', tx(p, 'connectivite').includes('4G') ? '4g' : ''].filter(Boolean)

/** « 1 500 m² · pente 80 % · RTK + LiDAR » : chiffres publiés seulement. */
const specs = (p: ProduitCatalogue) =>
  [nb(p, 'surface_m2') !== null ? `${nf.format(nb(p, 'surface_m2')!)} m²` : null, nb(p, 'pente_pct') !== null ? `pente ${nb(p, 'pente_pct')} %` : null, tx(p, 'guidage') || null].filter(Boolean).join(' · ')
const court = (p: ProduitCatalogue) => (nb(p, 'surface_m2') !== null ? `${nf.format(nb(p, 'surface_m2')!)} m²` : 'surface non publiée')

/** Poses du gabarit C → poses du robot de QRT (public/images/mascotte). */
const POSES: Record<string, Pose> = { lunettes: 'lecture', loupe: 'loupe', telecommande: 'side' }

const SURFACES_ACCUEIL = [
  { label: 'Moins de 300 m²', hint: 'cour, petit jardin' },
  { label: '300 à 800 m²', hint: 'jardin de pavillon' },
  { label: '800 à 2 000 m²', hint: 'grand jardin' },
  { label: 'Plus de 2 000 m²', hint: 'terrain, verger' },
]

export const profilQrt: ProfilC = {
  budgets: BUDGETS,
  budget,
  finDescFiche: 'surface, pente et guidage d’après la fiche officielle',
  criteresMarque: 'surface, pente, guidage, bruit et connexion',
  mentionLiens: 'Liens partenaires : commission pour le site, même prix pour vous.',
  majPrix: 'Prix du jour chez Cdiscount, à la Fnac et chez Navimow, avec la date du relevé. Liens partenaires.',
  aideListe: 'Filtrez par surface, guidage et budget.',
  titreUsages: 'Par jardin',
  filtres: [
    { nom: 'surface', titre: 'Surface de la pelouse', items: SURFACES, test: (_f, p, v) => surfaceCle(p) === v, panneau: true },
    { nom: 'guidage', titre: 'Guidage', items: GUIDAGES, test: (_f, p, v) => guidageCle(p) === v, panneau: true },
    { nom: 'plus', titre: 'Terrain et antivol', items: PLUS, test: (_f, p, v) => plus(p).includes(v), panneau: true },
  ],
  attrs: (p) => ({ surface: surfaceCle(p), guidage: guidageCle(p), plus: plus(p).join(' ') }),
  specs,
  court,
  repere: () => null,
  comparateur: false,
  Mascotte: ({ pose, className }) => <MascotteQrt pose={POSES[pose ?? 'lunettes'] ?? 'lecture'} size={44} className={className} />,
  // Aucun robot sans photo en carte (propriétaire, 30/11/2026), ni sans prix du jour (offre datée du flux) : les mieux
  // notés qui ont les deux. Pas de lib/gc/v2 ici (import circulaire niches → enseignes → niche.config → niches).
  accueilListe: (f) => classementA(f).filter((x) => Boolean(x.p.image) && (x.p.offres ?? []).some((o) => o.prix > 0)),
  // Accueil : le robot qui tond le titre (gardé, consigne du 15/11/2026), puis la question de la surface vers le quiz.
  accueil: (_c, f) => (
    <div className="v2">
      <LawnHero lines={['Quel robot', 'pour votre', 'pelouse ?']} eyebrow={`${f.catalogue.length} robots tondeuses comparés`}>
        <p>Comparatifs, avis et guides pour choisir un robot tondeuse selon votre jardin, sans essai inventé.</p>
      </LawnHero>
      <div className="card quick">
        <h2>Quelle surface fait votre pelouse ?</h2>
        <div className="quick-opts">
          {SURFACES_ACCUEIL.map((s) => (
            <Link className="opt" href="/quiz" key={s.label}>
              {s.label}
              <small>{s.hint}</small>
            </Link>
          ))}
        </div>
      </div>
    </div>
  ),
}
