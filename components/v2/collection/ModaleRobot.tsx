'use client'
/**
 * ModaleRobot — fenêtre « Plus d'infos » de /robots-tondeuses (idée du propriétaire, 29/11/2026, pour garder la page propre).
 * Feuille qui monte du bas sur téléphone, fenêtre centrée sur ordinateur (app/v2-collection.css). Un seul <dialog> pour
 * toutes les cartes : un clic sur [data-infos] l'ouvre. Focus gardé (showModal), Échap et bouton retour ferment.
 */
import { useEffect, useRef, useState } from 'react'
import { RadarSuperpose } from '@/components/v2/gabarits/RadarSuperpose'
import { NoteSur10 } from '@/components/v2/gabarits/NoteSur10'
import { dateCourte, euros } from '@/lib/gabarits'
import type { DetailCollection as DetailRobot, DonneesDetails as DonneesCollectionRobots } from '@/lib/collection-page'
import { chargerDonnees, clicFond, ouvrirFeuille, type SourceDetails } from './donnees-client'

export function ModaleRobot({ source }: { source: SourceDetails }) {
  const boite = useRef<HTMLDialogElement>(null)
  const [d, setD] = useState<DonneesCollectionRobots | null>(null)
  const [id, setId] = useState<string | null>(null)
  const [erreur, setErreur] = useState(false)

  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-infos]')
      if (!b || !boite.current) return
      const choisi = b.dataset.infos as string
      setId(choisi)
      setErreur(false)
      ouvrirFeuille(boite.current, `infos-${choisi}`, () => setId(null))
      chargerDonnees(source).then(setD, () => setErreur(true))
    }
    document.addEventListener('click', clic)
    return () => document.removeEventListener('click', clic)
  }, [source])

  const r = id && d ? d.robots[id] : null
  return (
    <dialog ref={boite} className="cr-feuille" aria-labelledby="cr-infos-titre" onClick={clicFond}>
      <div className="cr-feuille__boite">
        <div className="cr-feuille__haut">
          <h2 id="cr-infos-titre" className="g-h2">
            {r ? r.nom : 'Plus d’infos'}
          </h2>
          <button type="button" className="g-ghost" onClick={() => boite.current?.close()}>
            Fermer
          </button>
        </div>
        {r && d ? <Contenu r={r} d={d} /> : <p className="g-note">{erreur ? 'Chargement impossible. Réessayez dans un instant.' : 'Chargement…'}</p>}
      </div>
    </dialog>
  )
}

function Contenu({ r, d }: { r: DetailRobot; d: DonneesCollectionRobots }) {
  const series = [r, ...r.rivaux.map((x) => d.robots[x]).filter(Boolean)].map((x) => x.serie)
  return (
    <>
      <div className="cr-feuille__note">
        <NoteSur10 note={r.note} />
        <span className="g-meta">{r.note === null ? 'pas de note : trop de chiffres non publiés' : 'note du barème public, sans essai'}</span>
      </div>
      <h3 className="g-h3">Face à 2 rivaux proches</h3>
      <RadarSuperpose axes={d.axes} series={series} total={d.total} />
      <h3 className="g-h3">6 chiffres clés</h3>
      <dl className="cr-specs">
        {r.specs.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.valeur}</dd>
          </div>
        ))}
      </dl>
      {r.source ? <p className="g-note">Source : {r.source}.</p> : null}
      <Liste titre="Bon choix si" lignes={r.pourQui} />
      <Liste titre="Mauvais choix si" lignes={r.pasPourQui} />
      <div className="cr-feuille__achat">
        {r.achat ? (
          <>
            <p className="g-meta">
              {r.achat.prix && r.achat.date ? `${euros(r.achat.prix)} chez ${r.achat.marchand}, relevé le ${dateCourte(r.achat.date)}` : `Prix du jour sur ${r.achat.marchand}`}
            </p>
            <a className="btn g-btn" href={r.achat.url} rel="sponsored nofollow noopener" target="_blank" data-place="collection-modale">
              {r.achat.marchand === 'Amazon' ? 'Voir sur Amazon' : `Voir chez ${r.achat.marchand}`}
            </a>
            <p className="g-note">Lien partenaire : le site touche une commission, le prix reste le même pour vous.</p>
          </>
        ) : (
          <p className="g-hors">Hors stock chez nos marchands partenaires pour le moment.</p>
        )}
        {r.avis ? (
          // Lien simple (pas <Link>) : la page change entièrement, la fenêtre ne touche pas à l'historique en se fermant.
          <a className="g-ghost" href={r.avis}>
            Lire l’avis complet
          </a>
        ) : null}
      </div>
    </>
  )
}

function Liste({ titre, lignes }: { titre: string; lignes: string[] }) {
  if (!lignes.length) return null
  return (
    <>
      <h3 className="g-h3">{titre}</h3>
      <ul className="cr-liste">
        {lignes.map((l) => (
          <li key={l}>{l.charAt(0).toUpperCase() + l.slice(1)}.</li>
        ))}
      </ul>
    </>
  )
}
