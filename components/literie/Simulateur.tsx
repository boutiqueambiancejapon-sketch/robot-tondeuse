'use client'
/**
 * Simulateur d'enfoncement (demande du propriétaire du 08/12/2026) : poids + position → zone conseillée sur l'échelle
 * commune et forme de la colonne (alignée, creusée, cassée) sur un matelas de la fermeté choisie ; deux dormeurs pour
 * un couple. Règle du site (niches/literie/fermete.ts), pas un avis médical. Puis les matelas du catalogue placés dans
 * la zone, avec leur prix relevé.
 *
 * Mise en page (retour du propriétaire du 09/12/2026, « on perd de la place ») : sur tablette et ordinateur, réglages
 * (dormeurs, couple, fermeté essayée) dans une colonne collante à gauche, schéma et verdict à droite ; les 3 matelas en
 * grille de 3 cartes sur toute la largeur en dessous. Sur mobile : réglages, schéma, verdict, cartes.
 */
import Image from 'next/image'
import { useState } from 'react'
import { COLONNE_PHRASE, COLONNE_TITRE, NIVEAUX, POSITIONS, colonne, zone, zoneCouple, type Colonne, type Position } from '@/niches/literie/fermete'
import { ecart } from '@/niches/literie/squelette'
import { Squelette } from './Squelette'

export type MatelasSimu = {
  id: string
  nom: string
  href: string
  n: number
  note: number | null
  noteTxt: string | null
  prix: string | null
  releve: string | null
  photo: { src: string; w: number; h: number; credit: string } | null
  go: { href: string; label: string } | null
}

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

/** Verdict : titre court en gras (« Dormeur 2 · colonne alignée »), puis la phrase. */
function Verdict({ forme, qui }: { forme: Colonne; qui?: string }) {
  const t = qui ? `${qui} · ${COLONNE_TITRE[forme]}` : COLONNE_TITRE[forme].replace(/^c/, 'C')
  return (
    <p className={`simu-verdict v-${forme}`}>
      <b>{t}</b>
      <span>{COLONNE_PHRASE[forme]}</span>
    </p>
  )
}

function CarteSimu({ m }: { m: MatelasSimu }) {
  return (
    <div className="simu-carte">
      <a className="simu-carte-photo" href={m.href} tabIndex={-1} aria-hidden="true">
        {m.photo ? <Image src={m.photo.src} alt="" width={m.photo.w} height={m.photo.h} loading="lazy" unoptimized /> : null}
        {m.photo ? <span className="photo-credit">Photo : {m.photo.credit}</span> : null}
      </a>
      <a className="simu-carte-nom" href={m.href}>
        {m.nom}
      </a>
      <span className="simu-carte-chiffres">
        {m.noteTxt ? <b>{m.noteTxt}</b> : 'Pas de note'} · fermeté {m.n}/10
      </span>
      {m.prix ? (
        <span className="simu-carte-prix">
          <b>{m.prix}</b>
          {m.releve ? <small>{m.releve}</small> : null}
        </span>
      ) : null}
      {m.go ? (
        <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={m.go.href}>
          {m.go.label}
        </a>
      ) : null}
    </div>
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
      <div className="simu-haut">
        <div className="simu-entrees">
          <Dormeur kg={kg} setKg={setKg} pos={pos} setPos={setPos} titre={couple ? 'Dormeur 1' : 'Vous'} />
          <label className="simu-couple">
            <input type="checkbox" checked={couple} onChange={(e) => setCouple(e.target.checked)} /> Nous dormons à deux
          </label>
          {couple && <Dormeur kg={kg2} setKg={setKg2} pos={pos2} setPos={setPos2} titre="Dormeur 2" />}
          <label className="simu-essai">
            <span>
              Essayez un matelas de fermeté <b>{n}/10</b> ({NIVEAUX[n - 1].repere})
            </span>
            <input type="range" min={1} max={10} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} aria-valuetext={`fermeté ${n} sur 10`} />
          </label>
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
          <div className={couple ? 'simu-schemas deux' : 'simu-schemas'}>
            <div className="simu-schema-bloc">
              <Squelette pos={pos} forme={forme} ecart={ecart(n, z1)} n={n} kg={kg} titre={couple ? 'Dormeur 1' : undefined} />
              <Verdict forme={forme} qui={couple ? 'Dormeur 1' : undefined} />
            </div>
            {couple && (
              <div className="simu-schema-bloc">
                <Squelette pos={pos2} forme={forme2} ecart={ecart(n, z2)} n={n} kg={kg2} titre="Dormeur 2" />
                <Verdict forme={forme2} qui="Dormeur 2" />
              </div>
            )}
          </div>
        </div>
      </div>
      {zc && (
        <div className="simu-modeles">
          <p className="simu-titre">{dedans.length ? `${dedans.length === 1 ? 'Le matelas placé' : `Les ${dedans.length} matelas les mieux notés`} dans votre zone` : 'Aucun matelas du site n’est encore placé dans cette zone.'}</p>
          {dedans.length > 0 && (
            <div className="simu-cartes">
              {dedans.map((m) => (
                <CarteSimu key={m.id} m={m} />
              ))}
            </div>
          )}
        </div>
      )}
      <div className="simu-pied">
        <a className="lien-fort" href={classement}>
          Voir tous les matelas sur l’échelle
        </a>
        <small>Règle du site, pas un avis médical : en cas de douleur au dos, demandez conseil à un médecin ou un kinésithérapeute.</small>
      </div>
    </div>
  )
}
