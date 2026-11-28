/**
 * Rattacher une vente à la page d'origine (plan marketing-CRO du 28/11/2026 : « revenu pour 100 visites » par page).
 * Awin accepte un paramètre `clickref` sur ses liens (cread.php et pclick.php) et le rend dans ses rapports de
 * transactions : on y met la page d'où part le clic, lue dans l'en-tête Referer au passage par /go/<jeton>.
 * Awin conseille 50 caractères au plus (au-delà, son rapport coupe) et des lettres et chiffres latins seulement.
 * Amazon ne prend pas de référence libre par lien : il faudrait un identifiant de suivi par groupe de pages (100 au plus
 * par compte, à créer par le propriétaire dans Partenaires Amazon). Le lien Amazon reste donc inchangé ici.
 */
const SITE_HOSTS = ['quel-robot-tondeuse.com', 'www.quel-robot-tondeuse.com', 'localhost']
const MAX = 50

/** Référence de page courte (« accueil », « avis-kress-kr285e », « robot-piscine_meilleur-robot-piscine »), ou null. */
export function pageRef(referer: string | null | undefined, hosts: string[] = SITE_HOSTS): string | null {
  if (!referer) return null
  let u: URL
  try {
    u = new URL(referer)
  } catch {
    return null
  }
  if (!hosts.includes(u.hostname)) return null
  const path = u.pathname.replace(/^\/+|\/+$/g, '')
  if (!path) return 'accueil'
  const ref = path
    .toLowerCase()
    .replace(/\//g, '_')
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, MAX)
  return ref || null
}

/** Ajoute clickref=<page> à un lien Awin qui n'en a pas encore ; tout autre lien est rendu tel quel. */
export function withPageRef(url: string, ref: string | null): string {
  if (!ref) return url
  let u: URL
  try {
    u = new URL(url)
  } catch {
    return url
  }
  if (!/(^|\.)awin1\.com$/i.test(u.hostname) || u.searchParams.has('clickref')) return url
  u.searchParams.set('clickref', ref)
  return u.toString()
}

/** Adresse de la page derrière une référence (inverse de pageRef), pour la copie des ventes Awin : « accueil » → « / ». */
export function refToPath(ref: string): string {
  return ref === 'accueil' ? '/' : `/${ref.replace(/_/g, '/')}`
}
