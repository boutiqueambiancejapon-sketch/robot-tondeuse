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
import { forcesLimites, mauvaisChoix, questions } from '@/lib/avis-base-texte'
import type { RobotBase } from '@/lib/avis-base'
import { concurrentsParDefaut } from '@/lib/radar'
import { noteFr } from '@/lib/note-objective'
import { robots } from './catalogue'
import { caracteristiquesQrt } from './fiches-c'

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

/** Robot de la base derrière une fiche (les textes des avis viennent de lib/avis-base-texte.ts, comme en ligne). */
const robot = (p: ProduitCatalogue) => (robots as RobotBase[]).find((r) => r.id === p.id) ?? null
/** Valeurs dérivées lues par la note (jamais affichées seules dans le tableau de la fiche). */
const DERIVEES = new Set(['note_navigation', 'note_connexion', 'prix_100m2'])
const caracteristiquesAffichees = caracteristiquesQrt.map((c) => c.id).filter((id) => !DERIVEES.has(id))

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
  // Fil des fiches d’avis comme avant le gabarit C : Accueil / Marques / <Marque> (19/12/2026).
  arianeFiche: () => ({ href: '/marques', label: 'Marques' }),
  repere: () => null,
  comparateur: false,
  // Fiche : mêmes textes que les avis générés en ligne (points forts et limites face à la base, anti-conseil, questions).
  points: (_f, x) => {
    const r = robot(x.p)
    if (!r) return { forts: [], defauts: [] }
    const { forces, limites } = forcesLimites(r, robots as RobotBase[])
    return { forts: forces.map((l) => `${l.axe} : ${l.texte}`), defauts: limites.map((l) => `${l.axe} : ${l.texte}`) }
  },
  texteFiche: (_f, x) => {
    const r = robot(x.p)
    if (!r) return { pour: null, contre: null, inconnu: null, questions: [], faq: [] }
    const pente = r.pente_pct ? ` et des pentes jusqu’à ${r.pente_pct} % annoncées` : ''
    const pour = r.surface_m2 ? `Pour un terrain jusqu’à ${nf.format(r.surface_m2)} m²${pente}, ${r.guidage === 'fil' ? 'avec câble périphérique' : 'sans câble périphérique'}.` : null
    const mc = mauvaisChoix(r)
    const rivaux = concurrentsParDefaut(r, robots, 2)
    return { pour, contre: mc.length ? `Mauvais choix pour ${mc.join(' ; ')}.` : null, inconnu: null, questions: [], faq: questions(r, rivaux).map((q) => ({ q: q.q, r: q.a })) }
  },
  // Pas de calcul d'image (vidéoprojecteur) : la section outil est retirée tant que « Convient-il à mon jardin ? » n'est pas porté.
  outilFiche: () => null,
  lignesFiche: () => caracteristiquesAffichees,
  alternative: {
    titreMoins: 'Moins chers, même guidage',
    titre: 'Pour un plus grand terrain',
    vide: 'Aucun robot au même guidage pour un plus grand terrain dans la sélection.',
    // Seulement des robots qui ont une fiche en ligne (jamais un lien vers une adresse absente).
    meme: (a, b) => Boolean(a.href) && guidageCle(a) === guidageCle(b),
    liste: (_f, x, autres) => autres.filter((y) => (nb(y.p, 'surface_m2') ?? 0) > (nb(x.p, 'surface_m2') ?? 0) && y.note.note !== null).sort((a, b) => (b.note.note ?? 0) - (a.note.note ?? 0)).slice(0, 3),
    motif: (y) => `${court(y.p)}${y.note.note !== null ? ` · ${noteFr(y.note.note)}/10` : ''}`,
  },
  pastilles: (x) => [court(x.p), nb(x.p, 'pente_pct') !== null ? `pente ${nb(x.p, 'pente_pct')} %` : '', tx(x.p, 'guidage'), tx(x.p, 'connectivite').includes('4G') ? '4G' : ''].filter(Boolean),
  Mascotte: ({ pose, className }) => <MascotteQrt pose={POSES[pose ?? 'lunettes'] ?? 'lecture'} size={44} className={className} />,
  // Aucun robot sans fiche en ligne ni sans photo en carte (propriétaire, 30/11/2026), ni sans prix du jour (offre datée du flux) : les mieux
  // notés qui ont les deux. Pas de lib/gc/v2 ici (import circulaire niches → enseignes → niche.config → niches).
  accueilListe: (f) => classementA(f).filter((x) => Boolean(x.p.href && x.p.image) && (x.p.offres ?? []).some((o) => o.prix > 0)),
  // Accueil : le robot qui tond le titre (gardé, consigne du 15/11/2026), puis la question de la surface vers le quiz.
  accueil: (_c, f) => (
    <div className="v2">
      <LawnHero lines={['Quel robot', 'pour votre', 'pelouse ?']} eyebrow={`${f.catalogue.length} robots tondeuses comparés`}>
        <p>Comparatifs, avis et guides pour choisir un robot tondeuse selon la surface, la pente et le guidage de votre jardin, chiffres tirés des fiches officielles.</p>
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
        {/* Liens de l'ancien accueil (19/12/2026) : mesurer la pelouse. */}
        <p className="dated">
          Le quiz vous conseille un robot, sans inscription ·{' '}
          <Link className="lnk" href="/superficie">
            Mesurer ma pelouse
          </Link>
        </p>
      </div>
    </div>
  ),
}
