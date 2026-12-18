/**
 * lib/accessoires-navimow.ts — pièces et accessoires de la boutique officielle Navimow (flux Awin, scripts/offres-navimow.mjs),
 * rangés dans content/offres/offres.json sous `acc:navimow:<référence>`. Une pièce n'est montrée sur la fiche d'un robot que si
 * son titre nomme ce modèle ou sa série après « pour » (« Batterie … pour i205 AWD/i206 AWD », « … pour X3 Series ») : aucune
 * compatibilité devinée. En stock seulement (le relevé écarte les ruptures), prix et date du relevé.
 */
import { offresQrt, parReleves } from './releves-qrt'
import { cleNom } from './offres-releves'
import { toGo } from './go'

export type AccessoireNavimow = { nom: string; prix: number; date: string; url: string }
type Releve = { prix?: number; url?: string; nom?: string; date?: string }

const liste = parReleves(
  () => [offresQrt()],
  () =>
    Object.entries(offresQrt() as Record<string, { navimow?: Releve }>)
      .filter(([k, v]) => k.startsWith('acc:navimow:') && v.navimow?.prix && v.navimow.url && v.navimow.date && v.navimow.nom)
      .map(([, v]) => v.navimow as Required<Releve>),
)

/** Motifs de compatibilité d'un robot : son modèle, puis sa série (« i2 awd », « x3 »…). Vide si le modèle n'est pas reconnu. */
export function motifsCompat(modele: string): RegExp[] {
  const m = ` ${cleNom(modele)} `.match(/ (i10[58])e? | (i2\d\d) (awd|lidar pro|lidar) | (x[34])(\d\d) /)
  if (!m) return []
  const mot = (s: string) => new RegExp(`(^| )${s}( |$)`)
  if (m[1]) return [mot(`${m[1]}e?`), mot('i1')]
  if (m[2]) {
    const type = m[3] === 'lidar' ? 'lidar(?! pro)' : m[3]
    return [mot(`${m[2]} ${type}`), mot(`i2 ${type}`)]
  }
  return [mot(`${m[4]}${m[5]}`), mot(m[4])]
}

/** Texte de compatibilité : ce qui suit « pour » (ou « for ») dans le titre du flux, en clé simple. */
const compat = (titre: string) => {
  const i = titre.search(/\b(pour|for)\b/i)
  return i < 0 ? null : cleNom(titre.slice(i).replace(/^\S+/, ''))
}

/** Nom affiché : sans « Navimow » en tête ni la répétition des robots compatibles après « - ». */
const nomCourt = (titre: string) =>
  titre
    .replace(/^Navimow\s+/i, '')
    .replace(/\s+-\s+(?=[^-]*$).*/, '')
    .replace(/\s+(de|du|des|pour)$/i, '') // titre coupé par le flux (« … pour station de - i105/… »)
    .trim()

export function accessoiresNavimow(modele: string, max = 6): AccessoireNavimow[] {
  const motifs = motifsCompat(modele)
  if (!motifs.length) return []
  return liste()
    .filter((a) => {
      const c = compat(a.nom)
      return c !== null && motifs.some((re) => re.test(c))
    })
    .sort((a, b) => a.prix - b.prix)
    .slice(0, max)
    .map((a) => ({ nom: nomCourt(a.nom), prix: a.prix, date: a.date, url: toGo(a.url) }))
}
