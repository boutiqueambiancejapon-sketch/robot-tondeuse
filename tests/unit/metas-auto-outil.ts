// Outil commun des tests de métas (lib/gc/metas-auto.ts) : calcule title et description de chaque page du plan du site.
import { writeFileSync } from 'node:fs'
export async function verifieMetas(site: string) {
  process.env.NEXT_PUBLIC_SITE = site
  process.env.NEXT_PUBLIC_LANGUE = 'fr'
  const { siteActif } = await import('@/niches')
  const R = await import('@/components/gc/routes')
  const titreDe = (m: { title?: unknown } | null | undefined) => {
    const t = m?.title as { absolute?: string } | string | undefined
    return typeof t === 'string' ? t : (t?.absolute ?? '')
  }
  const lignes: { chemin: string; titre: string; description: string }[] = []
  for (const url of R.urlsSitemapC()) {
    const chemin = new URL(url).pathname
    const parts = chemin.split('/').filter(Boolean)
    const m = parts.length === 0 ? R.metaAccueilC() : parts.length === 1 ? R.racineC(parts[0])?.meta : R.produitPageC(parts[0], parts[1])?.meta
    lignes.push({ chemin, titre: titreDe(m), description: String(m?.description ?? '') })
  }
  writeFileSync(`/tmp/metas-${site}.json`, JSON.stringify(lignes, null, 1))
  const dans = (s: string, a: number, b: number) => s.length >= a && s.length <= b
  const hors = lignes.filter((l) => !dans(l.titre, 60, 70) || !dans(l.description, 150, 160))
  const horsBornes = lignes.filter((l) => !dans(l.titre, 50, 78) || !dans(l.description, 135, 170)).map((l) => `${l.chemin} ${l.titre.length}/${l.description.length}`)
  // Formes écrites par la niche : aucun nombre de modèles, prix ni année en dur (emplacements {n}, {des}, {annee}…).
  const formes = JSON.stringify(siteActif.gabaritC ?? {}).match(/"(titres|descriptions)":\[[^\]]*\]/g) ?? []
  const chiffresEnDur = formes.flatMap((f) => f.match(/[^"{]*(\b\d+ (modèles?|matelas|lits?|sommiers?|vidéoprojecteurs?)\b|\d[\d  ]* ?€|\b20\d\d\b|[Tt]op \d+)[^"]*/g) ?? [])
  return { pages: lignes.length, hors: hors.map((l) => `${l.chemin} ${l.titre.length}/${l.description.length}`), horsBornes, chiffresEnDur }
}
