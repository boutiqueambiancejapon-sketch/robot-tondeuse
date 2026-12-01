'use client'
/**
 * « Le test du salon » (maquette C) : distance, pose, lumière de la pièce, usage. Pour chaque projecteur, taille
 * d'image calculée avec son rapport de projection publié (lib/gc/salon.ts) ; les modèles qui conviennent sont listés
 * dans l'ordre du classement. Sans JavaScript : le résultat des réglages par défaut (3 m, table, pénombre, films).
 */
import { useMemo, useState } from 'react'
import { CHOIX_DEFAUT, convient, LATENCE_JEUX, LUMENS_PAR_M2, lumensVises, metres, poucesDe, type ChoixSalon, type Lumiere, type Pose, type Usage, type ValeursSalon } from '@/lib/gc/salon'
import { Pop } from './Pop'

export type ProduitSalon = { id: string; nom: string; href: string; v: ValeursSalon }

const POSES: [Pose, string][] = [['table', 'Sur une table'], ['plafond', 'Au plafond'], ['mur', 'Contre le mur']]
const LUMIERES: [Lumiere, string][] = [['noir', 'Noir complet'], ['penombre', 'Pénombre'], ['jour', 'Plein jour']]
const USAGES: [Usage, string][] = [['films', 'Films'], ['match', 'Match'], ['jeux', 'Jeux'], ['tele', 'Télé du quotidien']]
const LIBELLE_LUMIERE: Record<Lumiere, string> = { noir: 'pièce noire', penombre: 'pénombre', jour: 'plein jour' }

const fr = (n: number, d: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d })

function Choix<T extends string>({ titre, options, valeur, choisir }: { titre: string; options: [T, string][]; valeur: T; choisir: (v: T) => void }) {
  return (
    <div className="ch" role="group" aria-label={titre}>
      {options.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={valeur === v} onClick={() => choisir(v)}>
          {l}
        </button>
      ))}
    </div>
  )
}

export function TestSalon({ produits, lien }: { produits: ProduitSalon[]; lien: string }) {
  const [c, setC] = useState<ChoixSalon>(CHOIX_DEFAUT)
  const mur = c.pose === 'mur'
  const ok = useMemo(() => produits.flatMap((p) => {
    const i = convient(p.v, c)
    return i ? [{ ...p, i }] : []
  }), [produits, c])
  const premier = ok[0]?.i ?? null
  const poser = (pose: Pose) => setC((x) => ({ ...x, pose, distance: pose === 'mur' ? 0.4 : x.distance < 1 ? 3 : x.distance }))
  const regles = [
    `${fr(LUMENS_PAR_M2[c.lumiere], 0)} lumens par m² d’image en ${LIBELLE_LUMIERE[c.lumiere]}`,
    c.usage === 'jeux' ? `latence de ${LATENCE_JEUX} ms ou moins` : null,
    c.usage === 'films' ? '4K' : null,
    c.pose === 'plafond' ? 'fixation au plafond prévue par la marque' : null,
  ].filter(Boolean)

  return (
    <section className="wrap quiz" id="test" aria-label="Votre pièce">
      <div className="qh">
        <Pop pose="test" />
        <h2>Le test du salon</h2>
      </div>
      <div className="steps">
        <div className="st">
          <span className="sn">1</span>
          <label htmlFor="dist">{mur ? 'Entre l’objectif et le mur ?' : 'Combien entre le projecteur et le mur ?'}</label>
          <output htmlFor="dist">{fr(c.distance, mur ? 2 : 1)} m</output>
          <input id="dist" type="range" min={mur ? 0.15 : 1} max={mur ? 0.6 : 6} step={mur ? 0.01 : 0.1} value={c.distance} aria-label="Distance entre le projecteur et le mur" onChange={(e) => setC((x) => ({ ...x, distance: Number(e.target.value) }))} />
        </div>
        <div className="st">
          <span className="sn">2</span>
          <span className="lb">Où va-t-il ?</span>
          <Choix titre="Où va-t-il ?" options={POSES} valeur={c.pose} choisir={poser} />
        </div>
        <div className="st">
          <span className="sn">3</span>
          <span className="lb">La pièce en journée</span>
          <Choix titre="La pièce en journée" options={LUMIERES} valeur={c.lumiere} choisir={(lumiere) => setC((x) => ({ ...x, lumiere }))} />
        </div>
        <div className="st">
          <span className="sn">4</span>
          <span className="lb">Surtout pour</span>
          <Choix titre="Surtout pour" options={USAGES} valeur={c.usage} choisir={(usage) => setC((x) => ({ ...x, usage }))} />
        </div>
      </div>
      <div className="rs" aria-live="polite">
        <div className="ecran" style={{ ['--w' as string]: premier ? Math.min(1, premier.largeur / 4).toFixed(3) : '0.3' }}>
          <span>{premier ? `${poucesDe(premier.largeur)} pouces` : 'Aucun modèle'}</span>
        </div>
        {premier ? (
          <p>
            Image de <b>{metres(premier.largeur)}</b> de large avec le {ok[0].nom} · viser <b>{fr(lumensVises(premier.largeur, c.lumiere), 0)} lumens</b> · <b>{ok.length}</b> modèle{ok.length > 1 ? 's' : ''}
          </p>
        ) : (
          <p>Aucun projecteur du site ne tient tous ces réglages avec les chiffres publiés. Changez la distance ou la lumière.</p>
        )}
        {ok.length > 0 && (
          <ul>
            {ok.slice(0, 3).map((p) => (
              <li key={p.id}>
                <a href={p.href}>
                  {p.nom} <span>{p.i.pouces} pouces</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="regle">Règles : {regles.join(', ')}. Largeur = distance ÷ rapport de projection publié.</p>
        <a className="btn" href={lien}>
          Voir le classement
        </a>
      </div>
    </section>
  )
}
