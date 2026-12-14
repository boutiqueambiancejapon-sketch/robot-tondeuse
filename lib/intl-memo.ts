/**
 * Formateurs Intl créés une seule fois par langue et par réglage (13/12/2026).
 * Un `new Intl.NumberFormat` / `Intl.DateTimeFormat` coûte environ 0,1 ms et garde sa mémoire hors du tas JavaScript :
 * le ramasse-miettes ne la voit pas. Créés à chaque appel dans le menu de chaque page (règle @prix des hubs budget),
 * ils ont fait monter la construction de Quelle TV choisir de 5 à plus de 8 Go (180 Mo par page).
 * Sans import : utilisable dans le navigateur comme sur le serveur.
 */
const nombres = new Map<string, Intl.NumberFormat>()
const dates = new Map<string, Intl.DateTimeFormat>()

export function formatNombre(langue: string, o: Intl.NumberFormatOptions = {}): Intl.NumberFormat {
  const k = `${langue}|${JSON.stringify(o)}`
  let f = nombres.get(k)
  if (!f) nombres.set(k, (f = new Intl.NumberFormat(langue, o)))
  return f
}

export function formatDate(langue: string, o: Intl.DateTimeFormatOptions = {}): Intl.DateTimeFormat {
  const k = `${langue}|${JSON.stringify(o)}`
  let f = dates.get(k)
  if (!f) dates.set(k, (f = new Intl.DateTimeFormat(langue, o)))
  return f
}

/** Nombre de formateurs gardés (tests : il reste petit quel que soit le nombre d'appels). */
export const formateursGardes = () => nombres.size + dates.size
