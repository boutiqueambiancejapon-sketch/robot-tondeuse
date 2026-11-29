/**
 * Cartes gardées par les filtres et « Mon jardin », annoncées par FiltresRobots (évènement « cr-filtres ») et gardées ici
 * pour un composant qui s'abonne après le premier envoi (la carte du marché est montée après les filtres).
 */
export const EVT_FILTRES = 'cr-filtres'
let dernieres: string[] | null = null

export function annoncerGardees(ids: string[]) {
  dernieres = ids
  window.dispatchEvent(new CustomEvent(EVT_FILTRES, { detail: ids }))
}
export const gardeesConnues = () => dernieres
