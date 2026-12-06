/** Formats français du gabarit A, sans dépendance (utilisables dans le navigateur). */
export const euros = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)} €`
export const dateFr = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')
export const noteFr = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** Première lettre en majuscule (« vidéoprojecteurs » → « Vidéoprojecteurs ») : noms de produit déclarés par la niche. */
export const majC = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
