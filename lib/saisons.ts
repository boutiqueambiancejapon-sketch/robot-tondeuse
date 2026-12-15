/**
 * Calendrier des temps forts du commerce (règle du propriétaire du 13/12/2026, « L'accueil vit avec l'année ») :
 * l'accueil de chaque site met en tête le temps fort du jour, choisi par la date, puis revient à sa version normale.
 * Deux calendriers (option `pays`, belge par défaut) :
 * - Belgique : soldes du 3 au 31 janvier et du 1er au 31 juillet, fêtes des mères et des pères le 2e dimanche de mai
 *   et de juin.
 * - France (15/12/2026, règle lue sur info.gouv.fr, article D. 310-15-2 du Code de commerce) : soldes d'hiver le 2e
 *   mercredi de janvier (le 1er s'il tombe après le 12), soldes d'été le dernier mercredi de juin (l'avant-dernier
 *   s'il tombe après le 28), 4 semaines chacune ; fête des mères le dernier dimanche de mai (1er dimanche de juin si
 *   c'est la Pentecôte), fête des pères le 3e dimanche de juin.
 * Black Friday le dernier vendredi de novembre dans les deux pays. Un site ajoute ses propres événements (matchs,
 * beaux jours) : ils passent avant le calendrier commun. Aucun texte ici : chaque site écrit le sien par clé.
 */
export type CleTempsFort = 'soldes-hiver' | 'saint-valentin' | 'fete-meres' | 'fete-peres' | 'soldes-ete' | 'rentree' | 'black-friday' | 'noel'
export type TempsFort = { cle: CleTempsFort | string; debut: string; fin: string }
export type OptionsTempsFort = {
  /** Calendrier du pays du site : 'be' (défaut) ou 'fr'. */
  pays?: 'be' | 'fr'
  /** Saint-Valentin seulement si le produit s'y prête (literie oui, TV non). */
  saintValentin?: boolean
  /** Événements propres au site, prioritaires (dates ISO incluses). */
  evenements?: TempsFort[]
}

const iso = (a: number, m: number, j: number) => `${a}-${String(m).padStart(2, '0')}-${String(j).padStart(2, '0')}`
/** Jour du mois du n-ième dimanche (n ≥ 1). */
const dimanche = (a: number, m: number, n: number) => {
  const premier = new Date(Date.UTC(a, m - 1, 1)).getUTCDay()
  return 1 + ((7 - premier) % 7) + 7 * (n - 1)
}
/** Date ISO décalée de n jours. */
const plus = (d: string, n: number) => new Date(Date.parse(`${d}T12:00:00Z`) + n * 86400000).toISOString().slice(0, 10)
/** Jour du mois du n-ième mercredi (n ≥ 1). */
const mercredi = (a: number, m: number, n: number) => {
  const premier = new Date(Date.UTC(a, m - 1, 1)).getUTCDay()
  return 1 + ((3 - premier + 7) % 7) + 7 * (n - 1)
}
/** Date ISO du dimanche de Pâques (calcul grégorien de Meeus). */
const paques = (a: number) => {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100
  const e = Math.floor(c / 4), f = c % 4, g = Math.floor((c + 8) / 25), i = Math.floor((c - g + 1) / 3)
  const hh = (19 * b + c - e - i + 15) % 30
  const k = Math.floor(d / 4), l = d % 4
  const ll = (32 + 2 * f + 2 * k - hh - l) % 7
  const mm = Math.floor((b + 11 * hh + 22 * ll) / 451)
  const mois = Math.floor((hh + ll - 7 * mm + 114) / 31)
  const jour = ((hh + ll - 7 * mm + 114) % 31) + 1
  return iso(a, mois, jour)
}
/** Dates françaises : début des soldes (hiver, été) et jour des fêtes des mères et des pères. */
const datesFrance = (a: number) => {
  const m2 = mercredi(a, 1, 2)
  const hiver = iso(a, 1, m2 > 12 ? m2 - 7 : m2)
  const dernierMercrediJuin = mercredi(a, 6, 5) <= 30 ? mercredi(a, 6, 5) : mercredi(a, 6, 4)
  const ete = iso(a, 6, dernierMercrediJuin > 28 ? dernierMercrediJuin - 7 : dernierMercrediJuin)
  const dernierDimancheMai = dimanche(a, 5, 5) <= 31 ? dimanche(a, 5, 5) : dimanche(a, 5, 4)
  const meres = iso(a, 5, dernierDimancheMai) === plus(paques(a), 49) ? plus(iso(a, 5, dernierDimancheMai), 7) : iso(a, 5, dernierDimancheMai)
  return { hiver, ete, meres, peres: iso(a, 6, dimanche(a, 6, 3)) }
}
/** Jour du mois du dernier vendredi de novembre. */
const blackFriday = (a: number) => {
  const d = new Date(Date.UTC(a, 10, 30)).getUTCDay()
  return 30 - ((d + 7 - 5) % 7)
}

/** Temps forts de l'année a, dans l'ordre du calendrier. */
export function calendrier(a: number, o: OptionsTempsFort = {}): TempsFort[] {
  const bf = blackFriday(a)
  const fr = o.pays === 'fr' ? datesFrance(a) : null
  const soldesHiver = fr ? { debut: fr.hiver, fin: plus(fr.hiver, 27) } : { debut: iso(a, 1, 3), fin: iso(a, 1, 31) }
  const soldesEte = fr ? { debut: fr.ete, fin: plus(fr.ete, 27) } : { debut: iso(a, 7, 1), fin: iso(a, 7, 31) }
  const meres = fr ? fr.meres : iso(a, 5, dimanche(a, 5, 2))
  const peres = fr ? fr.peres : iso(a, 6, dimanche(a, 6, 2))
  // Fêtes : les 14 jours qui précèdent ; la fête des pères commence au plus tôt le 1er juin et après la fête des mères.
  const debutPeres = [plus(peres, -14), iso(a, 6, 1), plus(meres, 1)].sort()[2]!
  return [
    { cle: 'soldes-hiver', ...soldesHiver },
    ...(o.saintValentin ? [{ cle: 'saint-valentin', debut: iso(a, 2, 1), fin: iso(a, 2, 14) }] : []),
    { cle: 'fete-meres', debut: plus(meres, -14), fin: meres },
    { cle: 'fete-peres', debut: debutPeres, fin: peres },
    { cle: 'soldes-ete', ...soldesEte },
    { cle: 'rentree', debut: iso(a, 8, 16), fin: iso(a, 9, 15) },
    // Black Friday : tout novembre jusqu'au Cyber Monday (lundi suivant, parfois le 1er ou 2 décembre).
    { cle: 'black-friday', debut: iso(a, 11, 1), fin: bf + 3 > 30 ? iso(a, 12, bf + 3 - 30) : iso(a, 11, bf + 3) },
    { cle: 'noel', debut: bf + 3 > 30 ? iso(a, 12, bf + 4 - 30) : iso(a, 12, 1), fin: iso(a, 12, 24) },
  ]
}

/** Temps fort du jour (date en heure de Bruxelles), ou null hors temps fort. */
export function tempsFort(date: Date = new Date(), o: OptionsTempsFort = {}): TempsFort | null {
  const jour = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
  const dans = (t: TempsFort) => t.debut <= jour && jour <= t.fin
  return (o.evenements ?? []).find(dans) ?? calendrier(Number(jour.slice(0, 4)), o).find(dans) ?? null
}
