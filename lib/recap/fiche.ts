/**
 * lib/recap/fiche.ts — fiche récap d'un guide (lead magnet du 08/12/2026), tirée du guide lui-même : « l'essentiel »
 * (résumé du frontmatter), puis par intertitre une case à cocher et ses points (listes du texte, sinon la 1re phrase),
 * puis les questions fréquentes. Rien n'est ajouté qui ne soit déjà dans la page : pas de faux bonus. Fonction pure.
 */
import type { LigneRecap } from './pdf'

export type GuideRecap = { titre: string; url: string; maj: string; resume: string[]; faq: { q: string; a: string }[]; corps: string }

/** Texte lisible d'une ligne Markdown : liens, gras, italique et code retirés. */
export const nettoyer = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/(^|\s)[*_]([^*_]+)[*_]/g, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const premierePhrase = (p: string) => {
  const m = p.match(/^.{20,}?[.!?](?=\s|$)/)
  return m ? m[0] : p
}

/** Sections du corps : intertitre H2 et ses points (listes) ou sa première phrase. */
export function sectionsRecap(corps: string): { titre: string; points: string[] }[] {
  const out: { titre: string; points: string[]; para: string | null }[] = []
  for (const brut of corps.split('\n')) {
    const l = brut.trim()
    if (!l || l.startsWith('<') || l.startsWith('|') || l.startsWith('>') || (l.startsWith('#') && !l.startsWith('## '))) continue
    if (l.startsWith('## ')) {
      out.push({ titre: nettoyer(l.slice(3)), points: [], para: null })
      continue
    }
    const s = out[out.length - 1]
    if (!s) continue
    const item = l.match(/^(?:[-*+]|\d+[.)])\s+(.*)$/)
    if (item) {
      if (s.points.length < 6) s.points.push(nettoyer(item[1]))
    } else if (!s.para) s.para = premierePhrase(nettoyer(l))
  }
  return out.map((s) => ({ titre: s.titre, points: s.points.length ? s.points : s.para ? [s.para] : [] }))
}

export function lignesRecap(g: GuideRecap, site: string): LigneRecap[] {
  const l: LigneRecap[] = [
    { texte: `Fiche récap · ${site}`, style: 'sous' },
    { texte: g.titre, style: 'titre' },
    { texte: `Tirée du guide mis à jour le ${g.maj.split('-').reverse().join('/')} : ${g.url}`, style: 'sous' },
  ]
  if (g.resume.length) {
    l.push({ texte: 'L’essentiel', style: 'h2' })
    for (const r of g.resume) l.push({ texte: nettoyer(r), style: 'puce' })
  }
  const ss = sectionsRecap(g.corps)
  if (ss.length) {
    l.push({ texte: 'À vérifier, point par point', style: 'h2' })
    for (const s of ss) {
      l.push({ texte: s.titre, style: 'case' })
      for (const p of s.points) l.push({ texte: p, style: 'puce' })
    }
  }
  if (g.faq.length) {
    l.push({ texte: 'Questions fréquentes', style: 'h2' })
    for (const f of g.faq) {
      l.push({ texte: nettoyer(f.q), style: 'case' })
      l.push({ texte: nettoyer(f.a), style: 'texte' })
    }
  }
  l.push({ texte: 'Les prix changent chaque jour : ils ne figurent pas dans cette fiche. Le prix du jour de chaque modèle est sur sa fiche, sur le site.', style: 'petit' })
  return l
}

/** Nom du fichier joint : lisible, sans accent. */
export const nomFichierRecap = (slug: string) => `fiche-recap-${slug}.pdf`
