/**
 * Bloc « source citable » du moteur produits (propriétaire, 16/12/2026) : un tableau tiré de NOS données (relevés de
 * prix, notes au barème, caractéristiques lues sur les fiches), que les autres sites et les IA peuvent copier, intégrer
 * ou citer avec un lien vers la page. Fonctions pures : textes copiés, code à intégrer, phrase de citation, JSON-LD
 * Dataset. Le rendu est dans components/citable/. Jamais de date écrite en dur : `date` vient toujours des données.
 */

export type Cellule = string | number
export type JeuCitable = {
  /** Titre du tableau (sert aussi de nom au Dataset). */
  titre: string
  /** Une phrase : ce que contient le tableau et d'où viennent les chiffres. */
  description: string
  /** Date du relevé le plus récent du tableau, AAAA-MM-JJ (tirée des données). */
  date: string
  /** Date du premier relevé quand le tableau couvre une période (historique de prix). */
  debut?: string
  colonnes: string[]
  lignes: Cellule[][]
}
export type Contexte = { site: string; url: string; langue: 'fr' | 'nl' }

const L = {
  fr: {
    source: 'Source',
    releve: 'Données relevées le',
    periode: (a: string, b: string) => `Données relevées du ${a} au ${b}`,
    maj: 'mis à jour le',
    licence: 'Réutilisation libre avec lien vers la page (licence CC BY 4.0).',
  },
  nl: {
    source: 'Bron',
    releve: 'Gegevens verzameld op',
    periode: (a: string, b: string) => `Gegevens verzameld van ${a} tot ${b}`,
    maj: 'bijgewerkt op',
    licence: 'Vrij herbruikbaar met een link naar de pagina (licentie CC BY 4.0).',
  },
}

/** 2026-12-16 → 16/12/2026 (FR) ou 16-12-2026 (NL). */
export function dateCourte(iso: string, langue: 'fr' | 'nl' = 'fr'): string {
  const [a, m, j] = iso.slice(0, 10).split('-')
  return langue === 'nl' ? `${j}-${m}-${a}` : `${j}/${m}/${a}`
}

/** « Données relevées le 16/12/2026 » ou « … du 22/11/2026 au 02/12/2026 ». */
export function mentionReleve(j: Pick<JeuCitable, 'date' | 'debut'>, langue: 'fr' | 'nl' = 'fr'): string {
  const t = L[langue]
  if (j.debut && j.debut.slice(0, 10) !== j.date.slice(0, 10)) return t.periode(dateCourte(j.debut, langue), dateCourte(j.date, langue))
  return `${t.releve} ${dateCourte(j.date, langue)}`
}

const deuxPoints = (langue: 'fr' | 'nl') => (langue === 'nl' ? ':' : ' :')
export const ligneSource = (c: Contexte) => `${L[c.langue].source}${deuxPoints(c.langue)} ${c.site}, ${c.url}`

const echappe = (s: Cellule) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Tableau HTML autonome (sans classe ni style du site), suivi de la ligne Source avec un lien normal (dofollow). */
export function tableauHtml(j: JeuCitable, c: Contexte): string {
  const tete = j.colonnes.map((x) => `<th>${echappe(x)}</th>`).join('')
  const corps = j.lignes.map((l) => `<tr>${l.map((x) => `<td>${echappe(x)}</td>`).join('')}</tr>`).join('\n')
  const src = L[c.langue].source
  return [
    `<table>`,
    `<caption>${echappe(j.titre)}</caption>`,
    `<thead><tr>${tete}</tr></thead>`,
    `<tbody>\n${corps}\n</tbody>`,
    `</table>`,
    `<p>${src}${deuxPoints(c.langue)} <a href="${echappe(c.url)}">${echappe(c.site)}</a>, ${echappe(c.url)} (${echappe(mentionReleve(j, c.langue))})</p>`,
  ].join('\n')
}

/** Version texte (tabulations) pour les tableurs et les éditeurs sans HTML. */
export function tableauTexte(j: JeuCitable, c: Contexte): string {
  return [j.titre, j.colonnes.join('\t'), ...j.lignes.map((l) => l.join('\t')), `${mentionReleve(j, c.langue)}.`, ligneSource(c)].join('\n')
}

/** Code à coller sur un autre site : le tableau dans un bloc, titre et lien vers la page. */
export function codeIntegrer(j: JeuCitable, c: Contexte): string {
  return `<figure class="source-citable">\n${tableauHtml(j, c)}\n</figure>`
}

/** Phrase de citation : titre, site, adresse, date de mise à jour. */
export function phraseCiter(j: JeuCitable, c: Contexte): string {
  const titre = c.langue === 'nl' ? `“${j.titre}”` : `« ${j.titre} »`
  return `${titre}, ${c.site}, ${L[c.langue].maj} ${dateCourte(j.date, c.langue)}. ${c.url}`
}

/** JSON-LD Dataset (schema.org) : nom, description, adresse, date, auteur, licence CC BY 4.0. */
export function datasetJsonLd(j: JeuCitable, c: Contexte & { siteUrl: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: j.titre,
    description: j.description,
    url: c.url,
    dateModified: j.date.slice(0, 10),
    ...(j.debut ? { temporalCoverage: `${j.debut.slice(0, 10)}/${j.date.slice(0, 10)}` } : {}),
    inLanguage: c.langue === 'nl' ? 'nl-BE' : 'fr',
    isAccessibleForFree: true,
    creator: { '@type': 'Organization', name: c.site, url: c.siteUrl },
    license: 'https://creativecommons.org/licenses/by/4.0/',
    usageInfo: L[c.langue].licence,
    variableMeasured: j.colonnes,
  }
}

export const libellesCitable = (langue: 'fr' | 'nl') =>
  langue === 'nl'
    ? {
        copier: 'Tabel kopiëren',
        integrer: 'Insluiten',
        citer: 'Citeren',
        copie: 'Gekopieerd',
        echec: 'Kopiëren mislukt',
        groupe: 'Deze tabel hergebruiken',
        licence: L.nl.licence,
      }
    : {
        copier: 'Copier le tableau',
        integrer: 'Intégrer',
        citer: 'Citer',
        copie: 'Copié',
        echec: 'Copie impossible',
        groupe: 'Réutiliser ce tableau',
        licence: L.fr.licence,
      }
