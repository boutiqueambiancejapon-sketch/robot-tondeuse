'use client'
/**
 * « Mon logement » du gabarit A : questions de niches/<site>/gabarit-a.ts, réponses gardées dans le navigateur
 * (aucun compte, aucun envoi). Accueil : nombre de robots qui conviennent + lien. Collection : chaque carte porte
 * son verdict (convient, à vérifier, ne convient pas) et peut être masquée. Sans JavaScript : toutes les cartes.
 */
import { useMemo, useState, useSyncExternalStore } from 'react'
import type { ProduitA } from '@/lib/ga/donnees'
import { choixParDefaut, choixValide, CLE_LOGEMENT, reponsesChoisies, verdict, type Choix, type Valeurs, type Verdict } from '@/lib/ga/logement'
import type { QuestionLogement } from '@/lib/ga/types'
import { CarteA } from './Carte'

const LIBELLE: Record<Verdict, string> = { convient: 'Convient à votre logement', limite: 'À vérifier : chiffre non publié', non: 'Ne convient pas' }

// Choix gardé dans le navigateur, lu comme une source externe (aucun setState dans un effet).
const EVT = 'ga-logement'
const abonner = (f: () => void) => {
  window.addEventListener('storage', f)
  window.addEventListener(EVT, f)
  return () => {
    window.removeEventListener('storage', f)
    window.removeEventListener(EVT, f)
  }
}
const lire = () => {
  try {
    return localStorage.getItem(CLE_LOGEMENT)
  } catch {
    return null
  }
}

const valeursDe = (x: ProduitA): Valeurs =>
  Object.fromEntries(Object.entries(x.p.caracteristiques).map(([k, v]) => [k, typeof v === 'number' ? v : null]))

export function MonLogement({ questions, items, mode, lien }: { questions: QuestionLogement[]; items: ProduitA[]; mode: 'accueil' | 'collection'; lien?: string }) {
  const brut = useSyncExternalStore(abonner, lire, () => null)
  const [local, setLocal] = useState<Choix | null>(null)
  const choix: Choix = useMemo(() => {
    if (local) return local
    try {
      return choixValide(questions, JSON.parse(brut ?? 'null'))
    } catch {
      return choixParDefaut(questions)
    }
  }, [brut, local, questions])
  const [masquer, setMasquer] = useState(false)
  const choisir = (q: string, r: string) => {
    const neuf = { ...choix, [q]: r }
    setLocal(neuf)
    try {
      localStorage.setItem(CLE_LOGEMENT, JSON.stringify(neuf))
      window.dispatchEvent(new Event(EVT))
    } catch {
      /* navigation privée : le choix vaut pour la page */
    }
  }
  const verdicts = useMemo(() => new Map(items.map((x) => [x.p.id, verdict(questions, choix, valeursDe(x))])), [items, questions, choix])
  const convient = items.filter((x) => verdicts.get(x.p.id) === 'convient').length
  const regles = reponsesChoisies(questions, choix).filter((r) => r.regle).map((r) => r.regle)
  const visibles = masquer ? items.filter((x) => verdicts.get(x.p.id) !== 'non') : items

  return (
    <>
      <section className="quiz" id="logement" aria-label="Votre logement">
        <h2>Votre logement</h2>
        {questions.map((q) => (
          <div key={q.id}>
            <div className="q">{q.label}</div>
            <div className="ch" role="group" aria-label={q.label}>
              {q.reponses.map((r) => (
                <button key={r.id} type="button" aria-pressed={choix[q.id] === r.id} onClick={() => choisir(q.id, r.id)}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="res" aria-live="polite">
          <div>
            <b>{convient}</b> <span>robot{convient > 1 ? 's' : ''} pour votre logement</span>
          </div>
          {mode === 'accueil' && lien && (
            <a className="btn" href={lien}>
              Les voir
            </a>
          )}
          {mode === 'collection' && (
            <label className="masquer">
              <input type="checkbox" checked={masquer} onChange={(e) => setMasquer(e.target.checked)} /> Masquer ceux qui ne conviennent pas
            </label>
          )}
        </div>
        <p className="regles">{regles.length ? `Règle appliquée : ${regles.join(', ')}, d’après les chiffres des marques.` : 'Aucune contrainte choisie : tous les robots conviennent.'}</p>
      </section>
      {mode === 'collection' && (
        <div className="grille">
          {visibles.map((x) => {
            const v = verdicts.get(x.p.id) ?? 'limite'
            return <CarteA key={x.p.id} x={x} verdict={<span className={`verdict v-${v}`}>{LIBELLE[v]}</span>} />
          })}
        </div>
      )}
    </>
  )
}
