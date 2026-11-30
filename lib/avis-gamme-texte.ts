/**
 * lib/avis-gamme-texte.ts — phrases propres aux pages de gamme générées (/avis-<gamme>, lib/avis-base.ts) : réponse courte,
 * version à choisir selon la surface, écarts entre versions. Tout vient des chiffres de data/robots-tondeuses.json.
 */
import { texteGuidage, type RobotBase } from './avis-base'
import type { Question } from './avis-base-texte'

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
  const p = l.filter((r) => r.prix_eur)
  const dates = p.map((r) => r.prix_lu_le).filter((x): x is string => Boolean(x)).sort()
  const { communs, variables } = ecarts(l)
  const out = [
    `Le ${nom} existe en ${l.length} versions${s.length ? `, de ${borne(s)} m² annoncés` : ''}${p.length ? `, pour ${borne(p.map((r) => r.prix_eur as number))} € en prix public de la marque${dates.length ? ` (relevé du ${dateFr(dates.at(-1) as string)})` : ''}` : ''}.`,
  ]
  if (communs.length) out.push(`Toutes partagent ${communs.join(', ')}. ${variables.length ? `Changent d’une version à l’autre : la surface, ${variables.map((c) => c.label).join(', ')} et le prix.` : 'Seuls la surface et le prix changent.'}`)
  return out
}

/** Questions de gamme, avant celles de la version principale. */
export function questionsGamme(nom: string, robots: RobotBase[]): Question[] {
  const l = parSurface(robots).filter((r) => r.surface_m2)
  const q: Question[] = []
  if (l.length > 1)
    q.push({
      q: `Quelle version du ${nom} choisir ?`,
      a: `${l
        .map((r, i) => `${i === 0 ? 'jusqu’à' : `de ${nf.format(surfaceConfort(l[i - 1].surface_m2 as number))} à`} ${nf.format(surfaceConfort(r.surface_m2 as number))} m² de pelouse, le ${r.modele}${r.prix_eur ? ` (${nf.format(r.prix_eur)} €)` : ''}`)
        .join(' ; ')
        .replace(/^./, (c) => c.toUpperCase())}. On garde un quart de marge sous la surface annoncée, pour les semaines de forte pousse et les terrains découpés.`,
    })
  const { variables, val } = ecarts(l)
  if (variables.length)
    q.push({
      q: `Quelles différences entre les versions du ${nom} ?`,
      a: variables.map((c) => `${c.label.replace(/^./, (x) => x.toUpperCase())} : ${l.map((r) => `${val(r, c)} (${r.modele})`).join(', ')}`).join('. ') + '. Chiffres annoncés par la marque.',
    })
  return q
}
