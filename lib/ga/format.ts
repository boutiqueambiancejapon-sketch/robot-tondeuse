import { prixLangue } from '@/lib/i18n/interface'
import { formatNombre } from '@/lib/intl-memo'
/** Formats français du gabarit A, sans dépendance (utilisables dans le navigateur). */
/** Prix affiché ; sur un site en néerlandais (welke-tv-kiezen.be), format nl-BE « € 1.899 » (lib/i18n). */
export const euros = (n: number) => (process.env.NEXT_PUBLIC_LANGUE === 'nl' ? prixLangue(n, 'nl') : `${formatNombre('fr-FR', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)} €`)
export const dateFr = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')
export const noteFr = (n: number) => formatNombre('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n)

/** Première lettre en majuscule (« vidéoprojecteurs » → « Vidéoprojecteurs ») : noms de produit déclarés par la niche. */
export const majC = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
