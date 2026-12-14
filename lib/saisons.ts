/**
 * Calendrier des temps forts du commerce (règle du propriétaire du 13/12/2026, « L'accueil vit avec l'année ») :
 * l'accueil de chaque site met en tête le temps fort du jour, choisi par la date, puis revient à sa version normale.
 * Calendrier belge et français (soldes du 3 au 31 janvier et en juillet, fêtes des mères et des pères le 2e dimanche
 * de mai et de juin, Black Friday le dernier vendredi de novembre). Un site ajoute ses propres événements (matchs,
 * beaux jours) : ils passent avant le calendrier commun. Aucun texte ici : chaque site écrit le sien par clé.
 */
export type CleTempsFort = 'soldes-hiver' | 'saint-valentin' | 'fete-meres' | 'fete-peres' | 'soldes-ete' | 'rentree' | 'black-friday' | 'noel'
export type TempsFort = { cle: CleTempsFort | string; debut: string; fin: string }
export type OptionsTempsFort = {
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
/** Jour du mois du dernier vendredi de novembre. */
const blackFriday = (a: number) => {
  const d = new Date(Date.UTC(a, 10, 30)).getUTCDay()
  return 30 - ((d + 7 - 5) % 7)
}

/** Temps forts de l'année a, dans l'ordre du calendrier. */
export function calendrier(a: number, o: OptionsTempsFort = {}): TempsFort[] {
  const bf = blackFriday(a)
  const meres = dimanche(a, 5, 2)
  const peres = dimanche(a, 6, 2)
  return [
    { cle: 'soldes-hiver', debut: iso(a, 1, 3), fin: iso(a, 1, 31) },
    ...(o.saintValentin ? [{ cle: 'saint-valentin', debut: iso(a, 2, 1), fin: iso(a, 2, 14) }] : []),
    { cle: 'fete-meres', debut: iso(a, 5, meres - 14), fin: iso(a, 5, meres) },
    { cle: 'fete-peres', debut: iso(a, 6, peres - 14 > 0 ? peres - 14 : 1), fin: iso(a, 6, peres) },
    { cle: 'soldes-ete', debut: iso(a, 7, 1), fin: iso(a, 7, 31) },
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
