// Familles de mots-clés communes à toutes les niches du moteur produits (propriétaire, 06/12/2026 : « des catégories de
// mots-clés pour que ça fonctionne avec tout : marque, budget, persona, alternative, promo, soldes, pas cher… »).
// Chaque famille correspond à un type de page que le moteur sait générer. Règles en français, indépendantes de la niche :
// la niche ne fournit que sa tête (« vidéoprojecteur »), ses marques et ses accessoires.

/** Ordre = priorité : une requête va dans la PREMIÈRE famille qui la reconnaît. */
export const FAMILLES = [
  { id: 'hors-sujet', page: 'aucune', rx: /\blocation\b|\blouer\b|occasion|reconditionn|\bpanne\b|\bsav\b|notice|mode d.emploi|pdf\b|driver|pilote|\bjeu\b concours|emploi|recrut/ },
  { id: 'enseigne', page: 'aucune (requête de marchand : on ne cible pas, on garde le lien partenaire)', rx: /\b(boulanger|darty|fnac|leroy merlin|castorama|lidl|aldi|carrefour|auchan|leclerc|intermarch[ée]|super u|cdiscount|amazon|ikea|bricomarch[ée]|gamm vert|jardiland|brico d[ée]p[ôo]t|action|gifi|norauto|conforama|but)\b/ },
  { id: 'promo', page: 'hub promo / offres du moment (+ alerte e-mail)', rx: /\bpromo|promotion|soldes?\b|black friday|cyber monday|french days|prime day|\bbon plan|r[ée]duction|code promo|d[ée]stockage|vente flash|offre/ },
  { id: 'budget', page: 'hub par palier de prix (moteur : budgets de la niche)', rx: /moins de \d|\bsous \d|\d+ ?(€|euros?)\b|pas cher|petit prix|premier prix|bon march[ée]|entr[ée]e de gamme|haut de gamme|rapport qualit[ée].?prix/ },
  { id: 'prix', page: 'page « prix d’un … » (moteur)', rx: /\bprix\b|\bco[uû]t\b|combien co[uû]te|tarif/ },
  { id: 'alternative', page: 'duel X vs Y ou page « alternative à … »', rx: /\bvs\b|\bversus\b|\bou\b .+\bou\b|alternative|[ée]quivalent|comparer .+ et|diff[ée]rence entre/ },
  { id: 'avis', page: 'fiche modèle ou page marque (avis = intention d’achat)', rx: /\bavis\b|\btest\b|\bfiable|\bvaut.il|que vaut|retour d.exp[ée]rience|forum/ },
  { id: 'meilleur', page: 'classement ou hub (meilleur … + critère)', rx: /\bmeilleure?s?\b|\btop\b|comparatif|classement|quel(le)?s? .* choisir|lequel choisir/ },
  { id: 'probleme', page: 'guide pratique (blog : installer, entretenir, réparer)', rx: /comment|pourquoi|probl[èe]me|ne (marche|fonctionne|d[ée]marre|s.allume)|r[ée]gler|r[ée]glage|installer|installation|brancher|connecter|entretien|entretenir|nettoyer|hivernage|hiver|remplacer|changer|r[ée]initialiser|reset|tuto/ },
  { id: 'accessoire', page: 'catégorie accessoires du moteur', rx: null },
  { id: 'definition', page: 'guide « comprendre » (blog)', rx: /c.est quoi|qu.est.ce|d[ée]finition|signifie|veut dire|\blumens?\b|ansi|\biso\b|dlp|lcd|focale|r[ée]solution|hz\b|ip ?\d\d/ },
  { id: 'persona', page: 'hub usage / persona (moteur : usages de la niche)', rx: /\bpour (petit|grand|enfant|chambre|salon|ext[ée]rieur|jardin|terrain|pente|gaming|jeux?|foot|sport|bureau|[ée]cole|camping|voyage|senior|d[ée]butant|famille|appartement|maison|piscine hors sol|piscine enterr[ée]e|bassin|chien|chat|poils|allergique|moquette|parquet|escalier)|\bgaming|\bgamer|\bext[ée]rieur|\bportable|\bmini\b|\bsilencieu|\bcamping|\bnomade|\bpente|\bgrand terrain|petit jardin|\bhors sol|enterr[ée]e/ },
  { id: 'caracteristique', page: 'hub par caractéristique (moteur : règles de la niche)', rx: /\b4k\b|\b1080p|full hd|laser|\bled\b|wi.?fi|bluetooth|android|google tv|netflix|sans fil|sans c[aâ]ble|sans p[ée]rim[ée]tre|gps|rtk|lidar|cam[ée]ra|autonome|batterie|lithium|\b\d+ ?(m2|m²|w|v|lumens|ah|pa|kpa)\b|courte focale|ultra courte|motoris[ée]|connect[ée]|application|appli\b/ },
  { id: 'marque', page: 'page marque (moteur : marques servies)', rx: null },
  { id: 'tete', page: 'accueil, classement principal', rx: null },
]

const sansAccents = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/**
 * Famille d'une requête. niche = { tete: ['videoprojecteur', 'video projecteur', 'projecteur video'], marques: ['xgimi', …],
 * accessoires: ['ecran', 'toile', 'support', 'lampe', …] } (en minuscules, sans accents).
 */
export function familleDe(requete, niche) {
  const q = requete.toLowerCase()
  const n = sansAccents(q)
  const marque = niche.marques.find((m) => new RegExp(`\\b${sansAccents(m).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(n))
  for (const f of FAMILLES) {
    if (f.id === 'accessoire') { if (niche.accessoires.some((a) => new RegExp(`\\b${a}`).test(n))) return { famille: f.id, marque }; continue }
    if (f.id === 'marque') { if (marque) return { famille: f.id, marque }; continue }
    if (f.id === 'tete') return { famille: niche.tete.some((t) => n.includes(t)) ? 'tete' : 'autre', marque }
    const m = f.rx.exec(n) ?? f.rx.exec(q)
    if (m) return { famille: f.id, marque, terme: m[0].trim() }
  }
  return { famille: 'autre', marque }
}
