// Historique des prix Fnac et Cdiscount d'un site du gabarit C (flux Awin), pour les pages « Promo + marque » et
// « Black Friday + marque » (propriétaire, 11/12/2026). Une ligne par jour, par produit et par marchand (le dernier
// relevé du jour remplace le précédent), 400 jours gardés pour retrouver les prix du dernier Black Friday.
// Amazon n'y entre pas : son prix n'est gardé que 24 h (règle du Partenariat, lib/ga/amazon.ts).
// Usage :
//   node scripts/gc/historique-niche.mjs <site>             ajoute le relevé du jour (niches/<site>/offres.json)
//   node scripts/gc/historique-niche.mjs <site> --git       reconstruit tout depuis les versions de offres.json dans git
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { ajouterReleve, ecrireHistorique } from '../historique-awin.mjs'

export const JOURS_HISTO = 400
const [site, mode] = process.argv.slice(2)
if (!/^[a-z0-9-]+$/.test(site ?? '')) {
  console.error('Usage : node scripts/gc/historique-niche.mjs <site> [--git]')
  process.exit(1)
}
// Quel Robot Tondeuse (gabarit A, 12/12/2026) : relevé dans content/offres/offres.json, un prix daté par offre
// ({ <clé>: { cdiscount: { prix, date }, fnac: … } }) ; l'historique va dans content/offres/.
const QRT = site === 'robot-tondeuse'
const OFFRES = QRT ? 'content/offres/offres.json' : `niches/${site}/offres.json`
const SORTIE = QRT ? 'content/offres/historique-fnac-cdiscount.json' : `niches/${site}/historique-prix.json`
if (!existsSync(OFFRES)) {
  console.error(`${OFFRES} absent : rien n'est écrit.`)
  process.exit(1)
}

/** Ajoute un relevé (contenu de offres.json) à l'historique, daté du jour du relevé. */
const ajouterNiche = (histo, r) => (r?.releve && r.produits ? ajouterReleve(histo, r.produits, r.releve.slice(0, 10), JOURS_HISTO) : histo)
/** QRT : chaque offre porte sa date. Une ligne par (clé, marchand, jour) : le dernier relevé du jour remplace le précédent,
 *  sans effacer les autres produits du même jour (une offre ancienne non rafraîchie garde sa date d'origine). */
function ajouterQrt(histo, r) {
  const lignes = new Map(histo.map((l) => [`${l.cle}|${l.marchand}|${l.quand}`, l]))
  for (const [cle, parMarchand] of Object.entries(r ?? {})) {
    for (const [marchand, o] of Object.entries(parMarchand ?? {})) {
      if (!o?.date || typeof o.prix !== 'number' || !(o.prix > 0)) continue
      const quand = o.date.slice(0, 10)
      lignes.set(`${cle}|${marchand}|${quand}`, { cle, marchand, prix: o.prix, quand })
    }
  }
  const dernier = [...lignes.values()].reduce((m, l) => (l.quand > m ? l.quand : m), '')
  const limite = dernier ? new Date(Date.parse(dernier) - JOURS_HISTO * 86_400_000).toISOString().slice(0, 10) : ''
  return [...lignes.values()].filter((l) => l.quand >= limite).sort((a, b) => a.quand.localeCompare(b.quand) || a.cle.localeCompare(b.cle) || a.marchand.localeCompare(b.marchand))
}
const ajouter = QRT ? ajouterQrt : ajouterNiche

let histo = []
if (mode === '--git') {
  const versions = execFileSync('git', ['log', '--reverse', '--format=%H', '--', OFFRES], { encoding: 'utf8' }).split('\n').filter(Boolean)
  for (const h of versions) {
    try {
      histo = ajouter(histo, JSON.parse(execFileSync('git', ['show', `${h}:${OFFRES}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })))
    } catch {
      // Version illisible (fichier en cours d'écriture au moment du commit) : on passe.
    }
  }
} else {
  histo = existsSync(SORTIE) ? JSON.parse(readFileSync(SORTIE, 'utf8')) : []
}
histo = ajouter(histo, JSON.parse(readFileSync(OFFRES, 'utf8')))
writeFileSync(SORTIE, ecrireHistorique(histo))
console.log(`${SORTIE} : ${histo.length} lignes, ${new Set(histo.map((l) => l.quand)).size} jours.`)
