'use client'
/**
 * Simulateur d'enfoncement (demande du propriétaire du 08/12/2026) : poids + position → zone conseillée sur l'échelle
 * commune et forme de la colonne (alignée, creusée, cassée) sur un matelas de la fermeté choisie ; deux dormeurs pour
 * un couple. Règle du site (niches/literie/fermete.ts), pas un avis médical. Puis les matelas du catalogue placés dans
 * la zone, avec leur prix relevé.
 */
import { useState } from 'react'
import { COLONNE_TXT, NIVEAUX, POSITIONS, colonne, zone, zoneCouple, type Colonne, type Position } from '@/niches/literie/fermete'

export type MatelasSimu = { id: string; nom: string; href: string; n: number; note: number | null; prix: string | null }

function Dormeur({ kg, setKg, pos, setPos, titre }: { kg: number; setKg: (n: number) => void; pos: Position; setPos: (p: Position) => void; titre: string }) {
  return (
    <fieldset className="simu-dormeur">
      <legend>{titre}</legend>
      <label className="simu-poids">
        <span>
          Poids : <b>{kg} kg</b>
        </span>
        <input type="range" min={35} max={150} step={1} value={kg} onChange={(e) => setKg(Number(e.target.value))} aria-valuetext={`${kg} kilos`} />
      </label>
      <div className="choix" role="group" aria-label="Position de sommeil">
        {POSITIONS.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={pos === k} onClick={() => setPos(k)}>
            {l}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

/** Schéma : matelas vu de côté, dormeur allongé, colonne en trait épais. Courbe calculée, rien d'animé au défilement. */
function Schema({ forme, n, kg }: { forme: Colonne; n: number; kg: number }) {
  // Enfoncement du bassin (px) : plus le matelas est mou et le dormeur lourd, plus il plonge.
  const creux = Math.max(2, Math.min(26, (11 - n) * 2 + (kg - 60) / 8))
  const y0 = 62
  const bassin = forme === 'creusee' ? y0 + creux * 0.9 : forme === 'cassee' ? y0 - 4 : y0 + creux * 0.35
  const taille = forme === 'cassee' ? y0 - 12 : forme === 'creusee' ? y0 + creux * 0.6 : y0 + creux * 0.15
  const epaule = forme === 'cassee' ? y0 - 6 : y0 + creux * 0.3
  const dos = `M40 ${epaule} Q 95 ${taille} 150 ${bassin} T 230 ${y0 + 2}`
  const surface = `M10 ${y0 + 14} L40 ${epaule + 14} Q95 ${taille + 14} 150 ${bassin + 14} T230 ${y0 + 16} L270 ${y0 + 14}`
  return (
    <svg className={`simu-schema forme-${forme}`} viewBox="0 0 280 120" role="img" aria-label={COLONNE_TXT[forme]}>
      <rect x="10" y={y0 + 14} width="260" height="34" rx="8" className="s-matelas" />
      <path d={surface} className="s-surface" />
      <circle cx="26" cy={epaule - 4} r="13" className="s-corps" />
      <path d={dos} className="s-corps-trait" />
      <path d={dos} className="s-colonne" />
      <path d={`M40 ${y0} L230 ${y0}`} className="s-repere" />
    </svg>
  )
}

export function Simulateur({ matelas, classement }: { matelas: MatelasSimu[]; classement: string }) {
  const [kg, setKg] = useState(75)
  const [pos, setPos] = useState<Position>('cote')
  const [couple, setCouple] = useState(false)
  const [kg2, setKg2] = useState(62)
  const [pos2, setPos2] = useState<Position>('dos')
  const [n, setN] = useState(5)
  const z1 = zone(kg, pos)
  const z2 = zone(kg2, pos2)
  const zc = couple ? zoneCouple(z1, z2) : z1
  const forme = colonne(n, z1)
  const forme2 = colonne(n, z2)
  const dedans = zc ? matelas.filter((m) => m.n >= zc[0] && m.n <= zc[1]).sort((a, b) => (b.note ?? -1) - (a.note ?? -1)).slice(0, 3) : []
  const zoneTxt = (z: [number, number]) => `${z[0]} à ${z[1]} sur 10 (${NIVEAUX[z[0] - 1].nom.toLowerCase()} à ${NIVEAUX[z[1] - 1].nom.toLowerCase()})`
  return (
    <div className="simu" id="simulateur">
      <div className="simu-entrees">
        <Dormeur kg={kg} setKg={setKg} pos={pos} setPos={setPos} titre={couple ? 'Dormeur 1' : 'Vous'} />
        <label className="simu-couple">
          <input type="checkbox" checked={couple} onChange={(e) => setCouple(e.target.checked)} /> Nous dormons à deux
        </label>
        {couple && <Dormeur kg={kg2} setKg={setKg2} pos={pos2} setPos={setPos2} titre="Dormeur 2" />}
      </div>
      <div className="simu-sortie" aria-live="polite">
        <p className="simu-zone">
          {zc ? (
            <>
              Zone conseillée : <b>{zoneTxt(zc)}</b>
            </>
          ) : (
            <>Vos zones ne se recouvrent pas : {zoneTxt(z1)} pour l’un, {zoneTxt(z2)} pour l’autre. Deux matelas de 80 ou 90 cm côte à côte, ou un matelas à deux fermetés, règlent la question.</>
          )}
        </p>
        <div role="list" className="echelle-crans mini" aria-hidden="true">
          {NIVEAUX.map((x) => (
            <div role="listitem" key={x.n} className={`cran cran-${x.n}${zc && x.n >= zc[0] && x.n <= zc[1] ? ' zone' : ''}${x.n === n ? ' ici' : ''}`}>
              <span>{x.n}</span>
            </div>
          ))}
        </div>
        <label className="simu-essai">
          <span>
            Essayez un matelas de fermeté <b>{n}/10</b> ({NIVEAUX[n - 1].repere})
          </span>
          <input type="range" min={1} max={10} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} aria-valuetext={`fermeté ${n} sur 10`} />
        </label>
        <Schema forme={forme} n={n} kg={kg} />
        <p className={`simu-verdict v-${forme}`}>{couple ? `Dormeur 1 : ${COLONNE_TXT[forme]}` : COLONNE_TXT[forme]}</p>
        {couple && <p className={`simu-verdict v-${forme2}`}>Dormeur 2 : {COLONNE_TXT[forme2]}</p>}
        {zc && (
          <div className="simu-modeles">
            <p className="simu-titre">{dedans.length ? `${dedans.length === 1 ? 'Le matelas placé' : `Les ${dedans.length} matelas les mieux notés placés`} dans votre zone` : 'Aucun matelas du site n’est encore placé dans cette zone.'}</p>
            {dedans.map((m) => (
              <a key={m.id} className="simu-modele" href={m.href}>
                <b>{m.nom}</b>
                <span>
                  {m.n}/10 sur l’échelle{m.prix ? ` · ${m.prix}` : ''}
                </span>
              </a>
            ))}
            <a className="lien-fort" href={classement}>
              Tous les matelas et leur place sur l’échelle
            </a>
          </div>
        )}
        <p className="petit doux">Règle du site, pas un avis médical : en cas de douleur au dos, demandez conseil à un médecin ou un kinésithérapeute.</p>
      </div>
    </div>
  )
}
