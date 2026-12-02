/**
 * lib/avis-gamme-texte.ts — phrases propres aux pages de gamme générées (/avis-<gamme>, lib/avis-base.ts) : réponse courte,
 * version à choisir selon la surface, écarts entre versions. Tout vient des chiffres de data/robots-tondeuses.json.
 */
import { du, le, Le, prixFr, texteGuidage, type RobotBase } from './avis-base'
import { luLe, type Question } from './avis-base-texte'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const dateFr = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const parSurface = (l: RobotBase[]) => [...l].sort((a, b) => (a.surface_m2 ?? 0) - (b.surface_m2 ?? 0))
const borne = (l: number[]) => (Math.min(...l) === Math.max(...l) ? nf.format(l[0]) : `${nf.format(Math.min(...l))} à ${nf.format(Math.max(...l))}`)

/** Marge d'un quart : un robot tond bien jusqu'aux trois quarts de la surface annoncée. */
export const surfaceConfort = (m2: number) => Math.round((m2 * 0.75) / 50) * 50

/** Champs qui changent d'une version à l'autre, et ceux qui restent communs. */
function ecarts(l: RobotBase[]) {
  const champs: { cle: keyof RobotBase; label: string; f: (v: never) => string }[] = [
    { cle: 'pente_pct', label: 'la pente', f: (v: number) => `${v} %` },
    { cle: 'guidage', label: 'le guidage', f: (v: string) => texteGuidage(v) },
    { cle: 'autonomie_min', label: 'l’autonomie', f: (v: number) => `${v} min` },
    { cle: 'zones_max', label: 'le nombre de zones', f: (v: number) => `${v}` },
    { cle: 'largeur_coupe_cm', label: 'la largeur de coupe', f: (v: number) => `${nf.format(v)} cm` },
    { cle: 'poids_kg', label: 'le poids', f: (v: number) => `${nf.format(v)} kg` },
  ]
  const connus = champs.filter((c) => l.every((r) => r[c.cle] !== null && r[c.cle] !== undefined))
  const val = (r: RobotBase, c: (typeof champs)[number]) => c.f(r[c.cle] as never)
  return {
    communs: connus.filter((c) => new Set(l.map((r) => val(r, c))).size === 1).map((c) => `${c.label} (${val(l[0], c)})`),
    variables: connus.filter((c) => new Set(l.map((r) => val(r, c))).size > 1),
    val,
  }
}

/** Réponse courte sous le titre (la version notée est dite sous le sélecteur). */
export function introGamme(nom: string, robots: RobotBase[]): string[] {
  const l = parSurface(robots)
  const s = l.map((r) => r.surface_m2).filter((x): x is number => Boolean(x))
  const p = l.map((r) => r.prix_eur).filter((x): x is number => Boolean(x))
  const dates = l.filter((r) => r.prix_eur).map((r) => r.prix_lu_le).filter((x): x is string => Boolean(x)).sort()
  const { communs, variables } = ecarts(l)
  const unique = (x: number[]) => new Set(x).size === 1
  const surface = s.length ? (unique(s) ? `, toutes annoncées pour ${borne(s)} m²` : `, de ${borne(s)} m² annoncés`) : ''
  const releve = dates.length ? ` (relevé du ${dateFr(dates.at(-1) as string)})` : ''
  // Un seul prix connu sur plusieurs versions : il reste attaché à sa version (Aspire R6V, la R4 n'a pas de prix public).
  const seul = p.length === 1 && l.length > 1 ? l.find((r) => r.prix_eur) : undefined
  const prix = !p.length ? '' : seul ? `, ${prixFr(p[0])} € en prix public de la marque pour ${le(seul.modele)}${releve}, sans prix public pour ${l.length === 2 ? 'l’autre' : 'les autres'}`
    : `, pour ${unique(p) ? prixFr(p[0]) : `${prixFr(Math.min(...p))} à ${prixFr(Math.max(...p))}`} € en prix public de la marque${releve}`
  const out = [`${Le(nom)} existe en ${l.length} versions${surface}${prix}.`]
  const change = [...(unique(s) ? [] : ['la surface']), ...variables.map((c) => c.label), ...(p.length > 1 && !unique(p) ? ['le prix'] : [])]
  const liste = change.length > 1 ? `${change.slice(0, -1).join(', ')} et ${change.at(-1)}` : (change[0] ?? '')
  if (communs.length) out.push(`Toutes partagent ${communs.join(', ')}. ${change.length ? `${change.length > 1 ? 'Changent' : 'Change'} d’une version à l’autre : ${liste}.` : 'Rien d’autre ne change dans les fiches officielles.'}`)
  return out
}

/** Questions de gamme, avant celles de la version principale. */
export function questionsGamme(nom: string, robots: RobotBase[]): Question[] {
  const l = parSurface(robots).filter((r) => r.surface_m2)
  const q: Question[] = []
  // Versions de même surface regroupées : « le KR120E (699 €) ou le KR121E (799 €) », jamais « de 1 150 à 1 150 m² ».
  const groupes = [...new Set(l.map((r) => r.surface_m2 as number))].map((m2) => ({ m2, rs: l.filter((r) => r.surface_m2 === m2).sort((a, b) => (a.prix_eur ?? 0) - (b.prix_eur ?? 0)) }))
  const versions = (rs: RobotBase[]) => rs.map((r) => `${le(r.modele)}${r.prix_eur ? ` (${prixFr(r.prix_eur)} €)` : ''}`).join(' ou ')
  const { variables: diff } = ecarts(l)
  if (l.length > 1 && groupes.length > 1)
    q.push({
      q: `Quelle version ${du(nom)} choisir ?`,
      a: `${groupes
        .map((g, i) => `${i === 0 ? 'jusqu’à' : `de ${nf.format(surfaceConfort(groupes[i - 1].m2))} à`} ${nf.format(surfaceConfort(g.m2))} m² de pelouse, ${versions(g.rs)}`)
        .join(' ; ')
        .replace(/^./, (c) => c.toUpperCase())}. On garde un quart de marge sous la surface annoncée, pour les semaines de forte pousse et les terrains découpés.${luLe(l, 'de la marque')}`,
    })
  else if (l.length > 1)
    q.push({
      q: `Quelle version ${du(nom)} choisir ?`,
      a: `Les ${l.length} versions annoncent ${nf.format(groupes[0].m2)} m², soit environ ${nf.format(surfaceConfort(groupes[0].m2))} m² de pelouse avec un quart de marge : ${versions(l)}. ${diff.length ? `Le choix se fait sur ${diff.map((c) => c.label).join(' et ')}, détaillés à la question suivante.` : 'Seul le prix les sépare.'}${luLe(l, 'de la marque')}`,
    })
  const { variables, val } = ecarts(l)
  if (variables.length)
    q.push({
      q: `Quelles différences entre les versions ${du(nom)} ?`,
      a: variables.map((c) => `${c.label.replace(/^./, (x) => x.toUpperCase())} : ${l.map((r) => `${val(r, c)} (${r.modele})`).join(', ')}`).join('. ') + '. Chiffres annoncés par la marque.',
    })
  return q
}
