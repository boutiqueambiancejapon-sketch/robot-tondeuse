/**
 * Règles communes des fiches et des FAQ (propriétaire, 07/12/2026), partagées par les tests (tests/unit/fiche-avis.test.tsx)
 * et le contrôle des pages servies (scripts/usine/pages-check.mjs).
 */
const texte = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

/** Formules de méthode qui sonnent IA, interdites sur les fiches (correction du propriétaire, 07/12/2026). */
export const MOTS_METHODE = /\bverdicts?\b|\btests? chiffr[ée]s?\b|\bnotre test\b|\btest[ée]e?s? par nous\b|\banalyse\b|\bm[ée]thodologie\b|\ben chiffres\b|\bd[ée]cryptage\b|\bpass[ée]e?s? au crible\b|\bsous la loupe\b/i

/**
 * FAQ d'une page : chaque <details> d'une section « Questions fréquentes » a son <summary><h3>…</h3></summary> ;
 * le H2 dit sur quoi portent les questions (« Questions fréquentes sur … », alerte seulement ailleurs que sur les
 * fiches) ; si un JSON-LD FAQPage existe, ses questions sont exactement les H3 affichés. Renvoie la liste des fautes.
 */
export function controlerFaq(html, { sujet = false } = {}) {
  const fautes = []
  for (const m of html.matchAll(/<section[^>]*>\s*<h2[^>]*>(Questions fréquentes[^<]*)<\/h2>([\s\S]*?)<\/section>/g)) {
    const [, h2, corps] = m
    if (sujet && !/^Questions fréquentes sur \S/.test(texte(h2))) fautes.push(`H2 sans sujet : « ${texte(h2)} »`)
    const details = [...corps.matchAll(/<details[^>]*>([\s\S]*?)<\/details>/g)]
    for (const d of details) if (!/^<summary[^>]*>\s*<h3[\s>]/.test(d[1].trim())) fautes.push(`question sans H3 : « ${texte(d[1]).slice(0, 60)} »`)
    if (details.length && !/class="[^"]*faq-q/.test(corps)) fautes.push('accordéon sans icône stylée (classe faq-q)')
  }
  const h3 = [...html.matchAll(/<summary[^>]*>\s*<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((x) => texte(x[1]))
  for (const s of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let d
    try { d = JSON.parse(s[1]) } catch { continue }
    for (const x of [d].flat()) {
      if (x?.['@type'] !== 'FAQPage') continue
      for (const q of x.mainEntity ?? []) if (!h3.includes(texte(q.name))) fautes.push(`JSON-LD sans question affichée : « ${q.name} »`)
    }
  }
  return fautes
}
