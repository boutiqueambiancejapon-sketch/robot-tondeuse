/**
 * lib/donnees-vivantes.ts — données relevées (prix, offres) lues au moment de servir la page, sans reconstruction
 * (propriétaire, 14/12/2026 : 149 constructions en 24 h, dont 21 échecs, parce que chaque relevé reconstruisait tout).
 * Conception : docs/usine/prix-au-rendu.md.
 *
 * Le fichier est relu sur le disque du site en ligne (dossier de la version, process.cwd() ; DONNEES_RACINE pour les tests) ; deploy-site.sh y recopie
 * le nouveau relevé sans rien reconstruire, et la page se régénère au plus tard une heure après (revalidate 3600).
 * Relu au plus une fois par minute, et seulement si sa date ou sa taille a changé : même objet renvoyé sinon, ce qui
 * garde valides les mémos du moteur rangés par objet (WeakMap). Fichier absent ou illisible : la copie de la
 * construction (`repli`, import JSON statique), jamais une page vide.
 */
// Pas d'import de node:fs : le moteur (niches/index) est aussi chargé par des composants du navigateur, où Turbopack
// refuse node:fs (essai du 14/12/2026). process.getBuiltinModule (Node ≥ 22.3) n'existe que côté serveur : ailleurs, repli.
type Fs = typeof import('node:fs')
type Path = typeof import('node:path')
const natif = <T,>(nom: string): T | null => {
  const p = typeof process === 'undefined' ? undefined : (process as { getBuiltinModule?: (n: string) => unknown }).getBuiltinModule
  return p ? (p(nom) as T) : null
}

type Entree = { cle: string; vu: number; valeur: unknown }
const lus = new Map<string, Entree>()
/** Délai entre deux regards sur le disque (ms). */
export const DELAI_RELECTURE_MS = 60_000

/** Contenu JSON du fichier `chemin` (relatif à la racine du site), relu s'il a changé ; `repli` sinon. */
export function lireJsonVivant<T>(chemin: string, repli: T, maintenant = Date.now()): T {
  const e = lus.get(chemin)
  if (e && maintenant - e.vu < DELAI_RELECTURE_MS) return e.valeur as T
  const fs = natif<Fs>('node:fs')
  const path = natif<Path>('node:path')
  if (!fs || !path) return repli
  try {
    const abs = path.join(process.env.DONNEES_RACINE || process.cwd(), chemin)
    const st = fs.statSync(abs)
    const cle = `${st.mtimeMs}:${st.size}`
    if (e && e.cle === cle) {
      e.vu = maintenant
      return e.valeur as T
    }
    const valeur = JSON.parse(fs.readFileSync(abs, 'utf8')) as T
    lus.set(chemin, { cle, vu: maintenant, valeur })
    return valeur
  } catch {
    // Relevé en cours d'écriture ou fichier absent : on garde la dernière lecture réussie, sinon la copie de la construction.
    if (e) return e.valeur as T
    return repli
  }
}

/** Tests : oublie les lectures gardées. */
export const oublierDonneesVivantes = () => lus.clear()
