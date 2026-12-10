/**
 * Barème des lits de Quel matelas choisir (accord du propriétaire, 08/12/2026). Document interne du moteur : aucune page ni
 * section « comment nous notons » sur le site. Règles complètes et justification : tasks/bareme-lits.md.
 *
 * Principe, comme les autres barèmes du moteur : déterministe, calculé seulement à partir des fiches des marchands,
 * jamais ajusté pour un marchand. Chaque champ `lit_*` est dérivé ici des caractéristiques relevées (texte de la fiche) :
 *   1 ou plus = annoncé sur la fiche ; 0 = fiche lue en entier, rien d'annoncé ; null = fiche pas lue ou valeur non
 *   publiée (le critère ne compte ni pour ni contre, la fiabilité baisse). Sous 70 % de points connus, pas de note.
 * Un critère sans objet (norme des lits en hauteur pour un lit au sol, âge minimum d'un lit adulte) sort du calcul.
 * Paliers posés le 08/12/2026 ; on ne les déplace jamais pour un modèle ou un partenaire.
 */
import type { Bareme, ProduitCatalogue, SourceDatee } from '../types'

const txt = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : '')
const num = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)

export const estLit = (p: ProduitCatalogue) => p.categorie === 'lits'
/** Couchage en hauteur au sens du décret n° 95-949 : lit superposé, mezzanine, lit marqué « haut » au catalogue. */
export const litEnHauteur = (p: ProduitCatalogue) => ['superpose', 'mezzanine'].includes(txt(p, 'type_lit')) || txt(p, 'lit_haut') === 'oui'
const bebe = (p: ProduitCatalogue) => p.caracteristiques.public === 'bebe'
/** Une norme de sécurité vise ce lit : couchage bébé (EN 716, EN 1130) ou couchage en hauteur (EN 747, NF D 62-100). */
export const normeApplicable = (p: ProduitCatalogue) => bebe(p) || litEnHauteur(p)
const pasAdulte = (p: ProduitCatalogue) => p.caracteristiques.public !== 'adulte'

/** Norme attendue selon le type de lit, telle qu'elle s'écrit sur une fiche. */
export function normeAttendue(p: ProduitCatalogue): { nom: string; motif: RegExp } | null {
  if (litEnHauteur(p)) return { nom: 'NF EN 747 (lits superposés et lits hauts)', motif: /EN\s*747|D\s*62[\s-]*100/i }
  if (!bebe(p)) return null
  if (['berceau', 'cododo'].includes(txt(p, 'type_lit'))) return { nom: 'NF EN 1130 (berceaux)', motif: /EN\s*1130/i }
  return { nom: 'NF EN 716 (lits d’enfant)', motif: /EN\s*716/i }
}

/**
 * La fiche produit du marchand a-t-elle été lue en entier ? Les modèles importés d'une page catalogue (nom, taille,
 * prix) ne le sont pas : une absence n'y prouve rien.
 */
export const ficheLue = (p: ProduitCatalogue) => p.sources.some((s) => !/catalogue/i.test(s.label))

/** Tailles de matelas courantes : vendues par au moins 3 marques de matelas du catalogue (calcul, pas une liste figée). */
export function taillesCourantes(catalogue: ProduitCatalogue[]): Set<string> {
  const marques = new Map<string, Set<string>>()
  for (const p of catalogue) {
    if (p.caracteristiques.famille !== 'matelas') continue
    for (const d of txt(p, 'dimensions').split(/,\s*/)) {
      const m = /^(\d{2,3})×(\d{2,3})$/.exec(d.trim())
      if (!m) continue
      const k = `${m[1]}×${m[2]}`
      marques.set(k, (marques.get(k) ?? new Set()).add(p.marque))
    }
  }
  return new Set([...marques].filter(([, s]) => s.size >= 3).map(([k]) => k))
}

/** Âge minimum écrit sur la fiche (« dès 3 ans », « déconseillé aux moins de 4 ans », « dès la naissance »), en années. */
export function ageMin(texte: string): number | null {
  if (!texte) return null
  if (/naissance/i.test(texte)) return 0
  const m = /(\d+)\s*ans/i.exec(texte)
  return m ? Number(m[1]) : null
}

const EVOLUTIF: [string, RegExp][] = [
  ['évolutif', /[ée]volutif|\d\s*en\s*1\b|convertible/i],
  ['hauteur réglable', /r[ée]glable|niveaux|\d\s*hauteurs/i],
  ['rangement', /tiroir|coffre|rangement/i],
  ['second couchage', /\bduo\b|gigogne/i],
  ['séparable', /s[ée]parable/i],
]

/** Usages en plus du couchage annoncés par le nom ou la fiche (évolutif, réglable, rangement, second couchage, séparable). */
export function usagesLit(p: ProduitCatalogue): string[] {
  const t = [p.modele, txt(p, 'materiaux'), txt(p, 'hauteur')].join(' ')
  return EVOLUTIF.filter(([, r]) => r.test(t)).map(([n]) => n)
}

/** Champs `lit_*` lus par le barème, dérivés des caractéristiques relevées. Ne touche pas aux autres catégories. */
export function deriverLit(p: ProduitCatalogue, courantes: Set<string>): Record<string, number | null> {
  const lue = ficheLue(p)
  const absent = lue ? 0 : null
  const certif = `${txt(p, 'certifications')} ${txt(p, 'materiaux')}`
  const norme = normeAttendue(p)
  const age = ageMin(txt(p, 'age'))
  const mat = txt(p, 'materiaux')
  const tailles = txt(p, 'dimensions').split(/,\s*/).filter(Boolean)
  const usages = usagesLit(p).length
  const essaiTxt = txt(p, 'essai_detail')
  const essai = num(p, 'essai_nuits')
  return {
    lit_norme: norme ? (norme.motif.test(certif) ? 1 : absent) : null,
    // Couchage en hauteur : le décret n° 95-949 interdit l'usage avant 6 ans ; un âge annoncé plus bas ne vaut rien.
    lit_age: age !== null ? (litEnHauteur(p) && age < 6 ? 0 : 1) : absent,
    lit_hauteurs: /\d+\s*cm/i.test(txt(p, 'hauteur')) ? 1 : absent,
    lit_taille: tailles.length ? (tailles.some((d) => courantes.has(d.trim())) ? 1 : 0) : null,
    lit_bois: mat ? (/massif/i.test(mat) ? (/particule|\bMDF\b|agglom[ée]r|m[ée]lamin|contreplaqu|contrecoll/i.test(mat) ? 0.5 : 1) : 0) : null,
    lit_label_bois: /FSC|PEFC/i.test(certif) ? 1 : absent,
    lit_usages: usages > 0 ? usages : absent,
    // L'essai ne compte que s'il couvre le lit (« matelas uniquement » : 0).
    lit_essai: essai === null ? null : /matelas uniquement/i.test(essaiTxt) ? 0 : essai,
  }
}

/** Sources publiques des règles de sécurité citées, ajoutées au bloc « Sources » des seules fiches concernées. */
const SOURCES_HAUTEUR: SourceDatee[] = [
  { label: 'décret n° 95-949 sur les couchages en hauteur, présenté par la Direction générale des entreprises', url: 'https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/couchages-en-hauteur-lits-superposes', lu_le: '2026-12-08' },
]
const SOURCES_BEBE: SourceDatee[] = [
  { label: 'décret n° 91-1292 sur les articles de puériculture, fiche de la DGCCRF sur Santé.fr', url: 'https://www.sante.fr/node/1268433', lu_le: '2026-12-08' },
  { label: 'normes de puériculture publiées au Journal officiel, Direction générale des entreprises', url: 'https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/puericulture', lu_le: '2026-12-08' },
]
export const sourcesNorme = (p: ProduitCatalogue): SourceDatee[] => (litEnHauteur(p) ? SOURCES_HAUTEUR : bebe(p) ? SOURCES_BEBE : [])

/** Catalogue prêt à noter : champs `lit_*` et sources des normes sur les lits, le reste inchangé. */
export function preparerLits(catalogue: ProduitCatalogue[]): ProduitCatalogue[] {
  const courantes = taillesCourantes(catalogue)
  return catalogue.map((p) => {
    if (!estLit(p)) return p
    const deja = new Set(p.sources.map((s) => s.url))
    return {
      ...p,
      caracteristiques: { ...p.caracteristiques, ...deriverLit(p, courantes) },
      // Sources des normes seulement là où la fiche lue permet d'en parler (points forts, défauts, âge en hauteur).
      sources: ficheLue(p) ? [...p.sources, ...sourcesNorme(p).filter((s) => !deja.has(s.url))] : p.sources,
    }
  })
}

/**
 * 10 points quand tous les critères visent le lit. Sécurité 4 (norme 2,5, âge 0,75, hauteurs 0,75) ; dimensions 1 ;
 * matériaux 1,5 (bois massif 1, bois certifié 0,5) ; usages 1 ; garantie et service 2,5 (garantie 1,25, retour 0,75,
 * essai 0,5). Garantie : 2 ans = garantie légale de conformité, 0 point.
 */
export const baremeLits: Bareme = {
  confianceMin: 70,
  criteres: [
    { id: 'norme', titre: 'Norme de sécurité annoncée', champ: 'lit_norme', max: 2.5, sens: 'haut', paliers: [{ des: 1, points: 2.5 }], applicable: normeApplicable },
    { id: 'age', titre: 'Âge minimum', champ: 'lit_age', max: 0.75, sens: 'haut', paliers: [{ des: 1, points: 0.75 }], applicable: pasAdulte },
    { id: 'hauteurs', titre: 'Hauteurs chiffrées', champ: 'lit_hauteurs', max: 0.75, sens: 'haut', paliers: [{ des: 1, points: 0.75 }] },
    { id: 'taille', titre: 'Taille de matelas courante', champ: 'lit_taille', max: 1, sens: 'haut', paliers: [{ des: 1, points: 1 }] },
    { id: 'bois', titre: 'Bois massif', champ: 'lit_bois', max: 1, sens: 'haut', paliers: [{ des: 0.5, points: 0.5 }, { des: 1, points: 1 }] },
    { id: 'label-bois', titre: 'Bois certifié FSC ou PEFC', champ: 'lit_label_bois', max: 0.5, sens: 'haut', paliers: [{ des: 1, points: 0.5 }] },
    { id: 'usages', titre: 'Lit évolutif ou rangement', champ: 'lit_usages', max: 1, sens: 'haut', paliers: [{ des: 1, points: 0.5 }, { des: 2, points: 1 }] },
    { id: 'garantie', titre: 'Garantie', champ: 'garantie_ans', max: 1.25, sens: 'haut', paliers: [{ des: 3, points: 0.5 }, { des: 5, points: 1 }, { des: 10, points: 1.25 }] },
    { id: 'retour', titre: 'Retour gratuit', champ: 'retour_gratuit', max: 0.75, sens: 'haut', paliers: [{ des: 1, points: 0.75 }] },
    { id: 'essai', titre: 'Essai du lit chez soi', champ: 'lit_essai', max: 0.5, sens: 'haut', paliers: [{ des: 30, points: 0.25 }, { des: 100, points: 0.5 }] },
  ],
}
