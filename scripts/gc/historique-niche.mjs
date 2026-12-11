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
const OFFRES = `niches/${site}/offres.json`
const SORTIE = `niches/${site}/historique-prix.json`
if (!existsSync(OFFRES)) {
  console.error(`${OFFRES} absent : rien n'est écrit.`)
  process.exit(1)
}

/** Ajoute un relevé (contenu de offres.json) à l'historique, daté du jour du relevé. */
const ajouter = (histo, r) => (r?.releve && r.produits ? ajouterReleve(histo, r.produits, r.releve.slice(0, 10), JOURS_HISTO) : histo)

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
