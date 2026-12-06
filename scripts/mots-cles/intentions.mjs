// Matrice d'intentions d'une niche (propriétaire, 06/12/2026 : « on n'attend plus d'export Semrush ni de volume pour
// décider d'une page ; avec les LLM, il y aura une intention pour tout »). Familles communes (familles.mjs) × entités de la
// niche (lib/intentions.ts : marques, modèles, paliers de prix, usages, caractéristiques, duels ; accessoires de
// mots-cles.json). Une requête = une page. Une page qui n'existe pas encore est notée « a-produire » : c'est la liste
// des pages à écrire. Semrush reste un bonus pour ordonner les priorités, jamais une condition.
//
// Usage : node scripts/mots-cles/intentions.mjs <site>            (résumé, rien n'est écrit)
//         node scripts/mots-cles/intentions.mjs <site> --ecrire   (complète niches/<site>/intentions.json)
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { familleDe } from './familles.mjs'

/** Requête normalisée : minuscules, sans accents ni ponctuation (même règle que le test anti-doublon). */
export const norme = (q) => q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
export const slugDe = (s) => norme(s).replace(/ /g, '-')
const ACCENTS = { ecran: 'écran', telecommande: 'télécommande', trepied: 'trépied', serpilliere: 'serpillière', pieces: 'pièces', ampoule: 'ampoule' }
const accent = (a) => ACCENTS[a.trim()] ?? a.trim()
const elision = (mot) => (/^[aeiouyhéè]/i.test(mot) ? 'l’' : 'le ')

/**
 * Matrice d'une niche. e : entités (lib/intentions.ts) ; mc : mots-cles.json (accessoires). Chaque ligne :
 * { requete, adresse, type, famille, statut: 'servie' | 'a-produire' | 'noindex' }.
 */
export function matrice(e, mc = {}) {
  const { un, slug } = e
  const out = []
  const add = (famille, type, page, ...requetes) => {
    const statut = page.servie === false ? 'a-produire' : page.indexable === false ? 'noindex' : 'servie'
    for (const requete of requetes) out.push({ requete, adresse: page.adresse, type, famille, statut, ...(page.terme ? { terme: page.terme } : {}) })
  }
  /** Page à produire ; terme : mot qui la distingue, pour retrouver une page existante qui y répond déjà. */
  const aFaire = (adresse, terme) => ({ adresse, servie: false, terme })
  // Meilleur, tête et pilier
  add('meilleur', 'classement', e.classement, `meilleur ${un}`, `comparatif ${un}`, `classement ${un}`)
  add('meilleur', 'pilier', e.guide, `quel ${un} choisir`, `comment choisir un ${un}`)
  // Budget : un palier = une page ; le premier palier indexable porte « pas cher »
  for (const p of e.paliers) add('budget', 'hub', p, p.requete, `${un} moins de ${p.max} euros`)
  const pasCher = e.paliers.find((p) => p.indexable)
  if (pasCher) add('budget', 'hub', pasCher, `${un} pas cher`, `meilleur ${un} pas cher`)
  // Prix et promo : pages communes du moteur, à produire
  if (e.prix) add('prix', 'hub', e.prix, ...new Set([...e.prix.requetes, `prix ${un}`, `combien coûte un ${un}`]))
  else add('prix', 'hub', aFaire(`/prix-${slug}`), `prix ${un}`, `combien coûte un ${un}`)
  add('promo', 'hub', aFaire(`/promo-${slug}`), `promo ${un}`, `${un} black friday`, `${un} soldes`)
  // Marques et modèles
  for (const m of e.marques) {
    add('marque', 'marque', m, `${un} ${m.nom}`, `meilleur ${un} ${m.nom}`)
    add('avis', 'marque', m, `avis ${un} ${m.nom}`)
  }
  for (const x of e.modeles) {
    add('avis', 'fiche', x, `${x.nom} avis`)
    add('prix', 'fiche', x, `prix ${x.nom}`)
    if (x.note !== null) add('alternative', 'article', aFaire(`/alternative-${slugDe(x.nom)}`), `alternative ${elision(x.nom) === 'l’' ? 'à l’' : 'au '}${x.nom}`.replace('au au', 'au'))
  }
  for (const d of e.duels) add('alternative', 'duel', d, `${d.a} vs ${d.b}`, `${d.a} ou ${d.b}`)
  // Usages (persona) et critères (caractéristique) déclarés par la niche
  for (const u of e.usages) add(u.famille, 'hub', u, `meilleur ${un} ${u.libelle}`, `${un} ${u.libelle}`)
  // Accessoires, définitions, problèmes : guides et pages à produire
  // Accessoires : les pages déclarées par le site (lib/accessoires) passent avant les guides génériques à produire.
  for (const p of e.accessoires ?? []) add('accessoire', 'hub', p, ...p.requetes)
  for (const a of mc.accessoires ?? []) add('accessoire', 'article', aFaire(`/guides/${slugDe(accent(a))}-${slug}`, accent(a)), `${accent(a)} ${un}`, `${accent(a)} pour ${un}`)
  for (const k of e.caracteristiques) add('definition', 'article', aFaire(`/guides/${slugDe(k)}-${slug}`, k), `${k} ${un}`)
  for (const [verbe, page] of [['installer', 'installer'], ['entretenir', 'entretenir'], ['nettoyer', 'entretenir']]) add('probleme', 'article', aFaire(`/guides/${page}-${slug}`), `comment ${verbe} un ${un}`)
  add('probleme', 'article', aFaire(`/guides/${slug}-ne-s-allume-pas`), `${un} ne s’allume pas`)
  // Une requête = une page : la première adresse gagne
  const vues = new Set()
  return out.filter((i) => {
    const k = norme(i.requete)
    if (vues.has(k)) return false
    vues.add(k)
    return true
  })
}

/**
 * Complète la carte existante : une requête déjà attribuée garde son adresse (choix rédigé), sauf les paliers de prix,
 * dont l'adresse est celle du moteur. Les nouvelles requêtes s'ajoutent à la fin.
 */
export function completer(carte, generees) {
  const parReq = new Map(generees.map((g) => [norme(g.requete), g]))
  const deja = new Set()
  const gardees = carte.map((i) => {
    deja.add(norme(i.requete))
    const g = parReq.get(norme(i.requete))
    // Palier de prix : adresse du moteur, et statut recalculé (un palier jumeau passe en noindex, puis revient).
    if (g && g.famille === 'budget') return { ...i, adresse: g.adresse, ...(i.famille ? { statut: g.statut } : {}) }
    // Une ligne de la matrice (famille) passe sur la page d'accessoires que le site sert désormais.
    if (g && i.famille && g.famille === 'accessoire' && g.type === 'hub') return { ...i, adresse: g.adresse, type: g.type, statut: g.statut }
    return i
  })
  // Une page à produire dont le sujet a déjà une page rédigée (« écran » → guide « mur ou écran ») vise cette page.
  const existante = (terme) => {
    const xs = carte.filter((i) => !i.famille && new RegExp(`\\b${norme(terme)}\\b`).test(norme(i.requete)))
    return xs.find((i) => i.adresse.includes(slugDe(terme))) ?? xs[0]
  }
  const nouvelles = generees
    .filter((g) => !deja.has(norme(g.requete)))
    .map((g) => {
      const e = g.statut === 'a-produire' && g.terme ? existante(g.terme) : null
      const { terme: _terme, ...reste } = g
      return e ? { ...reste, adresse: e.adresse, type: e.type, statut: 'servie' } : reste
    })
  return [...gardees, ...nouvelles]
}

/** Contrôle : la famille calculée par familles.mjs reconnaît la requête générée (sinon la règle commune a un trou). */
export function controleFamilles(generees, mc) {
  const niche = { tete: mc.tete ?? [], marques: mc.marques ?? [], accessoires: mc.accessoires ?? [] }
  return generees.filter((g) => !['meilleur', 'alternative', 'persona', 'caracteristique', 'definition'].includes(g.famille)).map((g) => ({ ...g, lue: familleDe(g.requete, niche).famille })).filter((g) => g.lue !== g.famille && !(g.famille === 'marque' && g.lue === 'meilleur') && !(g.famille === 'budget' && g.lue === 'meilleur'))
}

const ici = path.dirname(fileURLToPath(import.meta.url))
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = process.argv[2]
  if (!site) throw new Error('Usage : node scripts/mots-cles/intentions.mjs <site> [--ecrire]')
  const racine = path.resolve(ici, '..', '..')
  const e = JSON.parse(execFileSync(path.join(racine, 'node_modules', '.bin', 'tsx'), [path.join(ici, 'entites.ts'), site], { cwd: racine, encoding: 'utf8', maxBuffer: 1 << 26 }))
  const fMc = path.join(racine, 'niches', site, 'mots-cles.json')
  const mc = fs.existsSync(fMc) ? JSON.parse(fs.readFileSync(fMc, 'utf8')) : {}
  const generees = matrice(e, mc)
  const fCarte = path.join(racine, 'niches', site, 'intentions.json')
  const brut = fs.existsSync(fCarte) ? JSON.parse(fs.readFileSync(fCarte, 'utf8')) : { _lire: '', maj: '', intentions: [] }
  const intentions = completer(brut.intentions, generees)
  const parFamille = {}
  for (const g of generees) parFamille[g.famille] = (parFamille[g.famille] ?? 0) + 1
  const aProduire = [...new Set(intentions.filter((i) => i.statut === 'a-produire').map((i) => i.adresse))]
  console.log(`${site} : ${generees.length} requêtes générées, ${intentions.length - brut.intentions.length} nouvelles, ${aProduire.length} pages à produire.`)
  console.log(Object.entries(parFamille).map(([k, v]) => `${k} ${v}`).join(' · '))
  const trous = controleFamilles(generees, mc)
  if (trous.length) console.log(`Familles à revoir (${trous.length}) : ${trous.map((t) => `${t.requete} (${t.famille}) → ${t.lue}`).join(' ; ')}`)
  if (process.argv.includes('--ecrire')) {
    const _lire = 'Une requête cible = une seule adresse (propriétaire, 06/12/2026). Lignes à la main : choix rédigés, gardés. Lignes avec « famille » : matrice du moteur (scripts/mots-cles/intentions.mjs, familles × entités de la niche) ; statut « a-produire » = page à écrire, « noindex » = page servie sous le seuil. Paliers de prix : adresse du moteur (lib/budgets.ts). Semrush : seulement pour ordonner les priorités.'
    fs.writeFileSync(fCarte, `${JSON.stringify({ ...brut, _lire, maj: new Date().toISOString().slice(0, 10), intentions }, null, 1)}\n`)
    console.log(`Écrit : ${path.relative(racine, fCarte)}`)
  }
}
