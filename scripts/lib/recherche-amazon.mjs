// Recherche Amazon.fr des modèles d'une catégorie (API Creators, searchItems) pour un site du moteur (02/12/2026).
// Fonctions pures, testées dans tests/unit/recherche-amazon.test.ts. Seules les adresses des photos sont gardées.

/** Ressources demandées à la recherche : titre, marque, catégorie, prix et photo dans la même réponse. */
export const RESSOURCES_RECHERCHE = ['itemInfo.title', 'itemInfo.byLineInfo', 'offersV2.listings.price', 'images.primary.large', 'browseNodeInfo.browseNodes', 'browseNodeInfo.websiteSalesRank']

/** Une recherche est relancée au plus une fois par semaine (la photo et le prix, eux, sont relevés chaque nuit). */
export const JOURS_ENTRE_RECHERCHES = 7

/** Version du format de `autres` : une version plus récente que celle du fichier relance la recherche (v2 : rang des ventes). */
export const VERSION_RECHERCHE = 2

export function rechercheDue(autres, maintenant = Date.now(), jours = JOURS_ENTRE_RECHERCHES) {
  if ((autres?.version ?? 1) < VERSION_RECHERCHE) return true
  const t = Date.parse(autres?.trouve ?? '')
  return !Number.isFinite(t) || maintenant - t > jours * 24 * 3600 * 1000
}

const re = (s) => new RegExp(s, 'i')

/**
 * Article gardé si : titre ou catégorie du bon produit (`garder`), aucun mot exclu (`exclure` : accessoires,
 * reconditionnés, objets voisins), prix connu au moins égal à `prixMin`, photo sur les serveurs d'Amazon.
 * Un mot d'accessoire placé avant le nom du produit (« Lampe pour vidéoprojecteur… ») écarte aussi l'article.
 */
export function garderArticle(a, regles) {
  const titre = a.titre ?? ''
  const noeud = a.noeud ?? ''
  if (!a.asin || !a.image || !/^https:\/\/m\.media-amazon\.com\/images\//.test(a.image)) return false
  if (regles.noeudExclu && noeud && re(regles.noeudExclu).test(noeud)) return false
  if (!re(regles.garder).test(titre) && !(regles.noeud && re(regles.noeud).test(noeud))) return false
  if (re(regles.exclure).test(titre)) return false
  if (regles.accessoire) {
    const acc = titre.search(re(regles.accessoire))
    const prod = titre.search(/projecteur|projector|beamer/i)
    if (acc >= 0 && (prod < 0 || acc < prod)) return false
  }
  if (!Number.isFinite(a.prix) || a.prix < (regles.prixMin ?? 0)) return false
  return true
}

/** Articles d'une réponse searchItems, au format du relevé. */
export function lireRecherche(json, requete) {
  return (json?.searchResult?.items ?? []).map((it) => ({
    asin: it?.asin,
    titre: it?.itemInfo?.title?.displayValue ?? '',
    marque: it?.itemInfo?.byLineInfo?.brand?.displayValue ?? it?.itemInfo?.byLineInfo?.manufacturer?.displayValue ?? '',
    parent: it?.parentASIN ?? null,
    noeud: it?.browseNodeInfo?.browseNodes?.[0]?.displayName ?? null,
    image: it?.images?.primary?.large?.url ?? null,
    prix: it?.offersV2?.listings?.[0]?.price?.money?.amount ?? null,
    rang: it?.browseNodeInfo?.websiteSalesRank?.salesRank ?? it?.browseNodeInfo?.browseNodes?.[0]?.salesRank ?? null,
    requete,
  }))
}
