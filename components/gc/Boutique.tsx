/**
 * Blocs de la boutique V2 du gabarit C : liste filtrable (filtres à compteurs, tri), grille simple, plateau et
 * fenêtre du comparateur. Rendu serveur ; components/gc/Outils.tsx branche filtres, tri et comparateur.
 */
import { Carte, type CarteDonnees } from './Carte'
import { IconeFiltre } from './Pop'
import { OutilsListe } from './Outils'
import { profilC } from '@/lib/gc/profil'
import { fx } from '@/lib/i18n/langue'

export type GroupeFiltre = { nom: string; titre: string; items: [string, string][] }

function Plateau({ donnees }: { donnees?: object }) {
  if (!donnees) return null
  return (
    <>
      <div className="plateau" role="region" aria-label="Comparateur">
        <div className="wrap">
          <span className="noms" />
          <button className="vider" id="vider" type="button">
            Vider
          </button>
          <button className="btn btn-achat" id="comparer" type="button">
            Comparer
          </button>
        </div>
      </div>
      <dialog id="dlg-cmp" aria-labelledby="t-cmp">
        <div className="dlg-tete">
          <h2 id="t-cmp">Face à face</h2>
          <button className="btn btn-ligne" id="fermer-cmp" type="button">
            Fermer
          </button>
        </div>
        <div className="defile">
          <table className="tableau" id="tab-cmp" />
        </div>
      </dialog>
      <script type="application/json" id="donnees-cmp" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, '\\u003c') }} />
    </>
  )
}

/** Grille sans filtres (accueil, pages d'usage, de recul et de marque), avec le comparateur si des données sont données. */
export function Grille({ cartes, quatre, comparer }: { cartes: CarteDonnees[]; quatre?: boolean; comparer?: object }) {
  return (
    <>
      <div className={`grille${quatre ? ' quatre' : ''}`}>
        {cartes.map((d) => (
          <Carte key={d.id} d={{ ...d, cmp: comparer ? d.cmp : false }} />
        ))}
      </div>
      <Plateau donnees={comparer} />
      {comparer && <OutilsListe />}
    </>
  )
}

const TRIS: Record<string, [string, string][]> = {
  notes: [['note:desc', 'Mieux notés'], ['prixv:asc', 'Prix croissant'], ['prixv:desc', 'Prix décroissant'], ['lumens:desc', 'Plus lumineux']],
  amazon: [['rang:asc', 'Plus vendus'], ['prixv:asc', 'Prix croissant'], ['prixv:desc', 'Prix décroissant']],
}

/** Tris de la liste : ceux du profil de la niche pour les modèles notés (« Plus lumineux », « Plus ferme »…). */
const tris = (t: keyof typeof TRIS) => (t === 'notes' ? profilC().tris ?? TRIS.notes : TRIS[t])

/** Range les cartes selon le tri affiché par défaut (recette du 13/12 : « Prix croissant » affiché, liste non triée). Sans valeur : en fin de liste. */
export function trierCartes(cartes: CarteDonnees[], tri: string): CarteDonnees[] {
  const [cle, sens] = tri.split(':')
  // Seul le tri par prix est appliqué au rendu : les autres listes arrivent déjà dans l'ordre de leur page (QRT inchangé).
  if (cle !== 'prixv') return cartes
  const v = (c: CarteDonnees) => parseFloat(c.attrs[cle] ?? '')
  return cartes.slice().sort((a, b) => {
    const va = v(a), vb = v(b)
    if (isNaN(va)) return isNaN(vb) ? 0 : 1
    if (isNaN(vb)) return -1
    return sens === 'asc' ? va - vb : vb - va
  })
}

/** Liste filtrable : filtres à gauche (plein écran sur iPhone), outils, filtres actifs, grille. */
export function ListeFiltrable({ cartes, groupes, tri, comparer, recherche }: { cartes: CarteDonnees[]; groupes: GroupeFiltre[]; tri: keyof typeof TRIS; comparer?: object; recherche?: number }) {
  return (
    <div className="page-liste">
      <aside className="filtres" aria-label={fx('Filtres', 'Filters')}>
        <div className="haut">
          <h2>{fx('Filtrer', 'Filteren')}</h2>
          <button className="raz" type="button">
            {fx('Tout effacer', 'Alles wissen')}
          </button>
        </div>
        {recherche ? (
          <fieldset>
            <legend>Marque</legend>
            <label className="recherche">
              <span className="sr">Chercher une marque</span>
              <input id="q-marque" type="search" placeholder={`${recherche} marques : tapez un nom`} />
            </label>
          </fieldset>
        ) : null}
        {groupes.map((g) => (
          <fieldset key={g.nom}>
            <legend>{g.titre}</legend>
            {g.items.map(([v, lib]) => (
              <label key={v}>
                <input type="checkbox" name={g.nom} value={v} />
                <span className="l">{lib}</span>
                <span className="n" />
              </label>
            ))}
          </fieldset>
        ))}
        <button className="btn btn-nuit fermer-filtres" type="button">
          {fx('Voir les', 'Bekijk de')}{'\u00a0'}<span className="compte">{cartes.length}{'\u00a0'}{fx('modèles', 'modellen')}</span>
        </button>
      </aside>
      <div>
        <div className="outils">
          <button className="btn btn-ligne ouvrir-filtres" type="button">
            <IconeFiltre />
            {fx('Filtres', 'Filters')}
          </button>
          <span className="compte">{cartes.length}{'\u00a0'}{fx('modèles', 'modellen')}</span>
          <label>
            <span className="sr">{fx('Trier', 'Sorteren')}</span>
            <select id="tri" defaultValue={tris(tri)[0][0]}>
              {tris(tri).map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="actifs" id="actifs" />
        <div className="grille" id="grille">
          {trierCartes(cartes, tris(tri)[0][0]).map((d) => (
            <Carte key={d.id} d={{ ...d, cmp: comparer ? d.cmp : false }} />
          ))}
        </div>
      </div>
      <Plateau donnees={comparer} />
      <OutilsListe />
    </div>
  )
}
