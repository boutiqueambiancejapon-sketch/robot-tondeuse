// Imprime les entités d'une niche (lib/intentions.ts) en JSON, pour scripts/mots-cles/intentions.mjs.
// Usage : npx tsx scripts/mots-cles/entites.ts <site>
import { SITES } from '@/niches'
import { entitesNiche } from '@/lib/intentions'

const id = process.argv[2] ?? ''
const site = SITES[id]
if (!site) throw new Error(`Site inconnu : « ${id} ». Sites : ${Object.keys(SITES).join(', ')}`)
process.stdout.write(JSON.stringify(entitesNiche(site)))
