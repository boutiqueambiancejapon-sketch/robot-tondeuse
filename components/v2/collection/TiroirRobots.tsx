'use client'
/**
 * TiroirRobots — tiroir COMPARER de /robots-tondeuses : 2 à 4 robots choisis avec le bouton « Comparer » des cartes,
 * radars superposés et tableau des seules valeurs qui diffèrent. Une barre en bas apparaît dès le premier choix.
 * Même <dialog> que la fenêtre « Plus d'infos » (feuille sur téléphone, Échap et retour ferment).
 */
import { useEffect, useRef, useState } from 'react'
import { RadarSuperpose } from '@/components/v2/gabarits/RadarSuperpose'
import { dateCourte, euros } from '@/lib/gabarits'
import { differences, type LigneDiff } from '@/lib/modele/radar'
import { noteFr } from '@/lib/note-objective'
import type { DonneesDetails as DonneesCollectionRobots } from '@/lib/collection-page'
import { chargerDonnees, clicFond, ouvrirFeuille, type SourceDetails } from './donnees-client'

export const MAX_COMPARER = 4

export function TiroirRobots({ source, mot = 'robot' }: { source: SourceDetails; mot?: string }) {
  const boite = useRef<HTMLDialogElement>(null)
  const [choix, setChoix] = useState<string[]>([])
  const [d, setD] = useState<DonneesCollectionRobots | null>(null)

  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-comparer]')
      if (!b) return
      const id = b.dataset.comparer as string
      setChoix((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= MAX_COMPARER ? c : [...c, id]))
      chargerDonnees(source).then(setD, () => undefined)
    }
    document.addEventListener('click', clic)
    return () => document.removeEventListener('click', clic)
  }, [source])

  // État des boutons des cartes : « Dans la comparaison », et grisés quand 4 robots sont déjà choisis.
  useEffect(() => {
    document.querySelectorAll<HTMLButtonElement>('[data-comparer]').forEach((b) => {
      const pris = choix.includes(b.dataset.comparer as string)
      b.setAttribute('aria-pressed', String(pris))
      b.textContent = pris ? 'Retirer' : 'Comparer'
      b.disabled = !pris && choix.length >= MAX_COMPARER
    })
    if (choix.length < 2 && boite.current?.open) boite.current.close()
  }, [choix])

  const robots = d ? choix.map((id) => d.robots[id]).filter(Boolean) : []
  const extra: LigneDiff[] = [
    { label: 'Note', valeurs: robots.map((r) => (r.note !== null ? `${noteFr(r.note)}/10` : null)) },
    { label: 'Prix daté', valeurs: robots.map((r) => (r.prix ? `${euros(r.prix.montant)}, ${r.prix.source} le ${dateCourte(r.prix.date)}` : null)) },
    { label: 'Achat', valeurs: robots.map((r) => (r.achat ? r.achat.marchand : 'hors stock')) },
  ]
  const lignes = d ? differences(d.axes, robots.map((r) => r.serie), extra) : []

  return (
    <>
      {choix.length ? (
        <div className="g-tiroir__barre cr-barre">
          <span>
            {choix.length} {mot}{choix.length > 1 ? 's' : ''} sur {MAX_COMPARER}
            {choix.length < 2 ? ' : choisissez-en un autre' : ''}
          </span>
          <button type="button" className="btn g-btn" disabled={choix.length < 2} onClick={() => boite.current && ouvrirFeuille(boite.current, 'comparer', () => undefined)}>
            Comparer
          </button>
        </div>
      ) : null}
      <dialog ref={boite} className="cr-feuille" aria-labelledby="cr-cmp-titre" onClick={clicFond}>
        <div className="cr-feuille__boite">
          <div className="cr-feuille__haut">
            <h2 id="cr-cmp-titre" className="g-h2">
              Comparer {choix.length} {mot}s
            </h2>
            <button type="button" className="g-ghost" onClick={() => boite.current?.close()}>
              Fermer
            </button>
          </div>
          {d && robots.length >= 2 ? (
            <>
              <RadarSuperpose axes={d.axes} series={robots.map((r) => r.serie)} total={d.total} />
              <div className="tbl-wrap g-diff">
                <table className="tbl">
                  <caption className="g-note">Seules les lignes où les modèles diffèrent restent affichées.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Critère</th>
                      {robots.map((r, i) => (
                        <th key={r.id} scope="col" className={`radar__s--${i + 1}`}>
                          {r.nom}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lignes.map((l) => (
                      <tr key={l.label}>
                        <th scope="row">{l.label}</th>
                        {l.valeurs.map((v, i) => (
                          <td key={robots[i].id}>{v ?? 'non publié'}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="cr-retirer" role="group" aria-label="Retirer un robot">
                {robots.map((r) => (
                  <button key={r.id} type="button" className="g-ghost" onClick={() => setChoix((c) => c.filter((x) => x !== r.id))}>
                    Retirer {r.nom}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="g-note">Chargement…</p>
          )}
        </div>
      </dialog>
    </>
  )
}
