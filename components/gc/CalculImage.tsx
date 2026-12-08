'use client'
/**
 * Calculateur « distance ↔ taille d'image » posé dans un guide (lead magnet outil, 07/12/2026). Le résultat sort tout de
 * suite, dans les deux sens, puis les 3 modèles notés du catalogue qui donnent la taille voulue au recul donné (rapport
 * de projection publié, zoom compris), avec prix du jour et bouton marchand. Données : components/gc/GuideBlocs.tsx.
 * Sans JavaScript : le résultat par défaut (3 m, 100 pouces) est servi par le serveur.
 */
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AlerteForm } from '@/components/alertes/AlerteForm'
import { cibleSelection } from '@/lib/alertes/regles'

export type ModeleCalcul = { id: string; nom: string; href: string; rmin: number; rmax: number; note: string; prix: string; chez: string; releve: string; go: string; voir: string; img: string | null; alerte: string | null }

const DIAG = Math.hypot(16, 9) / 16 // diagonale / largeur en 16:9
const fr = (v: number, d = 2) => v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })
const mOuCm = (v: number) => (v >= 1 ? `${fr(v)} m` : `${Math.round(v * 100)} cm`)
const pouces = (largeur: number) => Math.round((largeur * DIAG) / 0.0254)
const largeur = (po: number) => (po * 0.0254) / DIAG
const RAPPORTS = [0.25, 0.69, 1, 1.2, 1.5]
/** Écart toléré sur la taille voulue : ±8 %, soit ±8 pouces à 100 pouces. */
const MARGE = 0.08

export function choisirModeles(modeles: ModeleCalcul[], recul: number, po: number, n = 3) {
  const r = recul / largeur(po)
  return modeles.filter((m) => m.rmin <= r * (1 + MARGE) && m.rmax >= r * (1 - MARGE)).slice(0, n)
}

/** `email` : nom du site et de sa lettre quand les alertes e-mail sont ouvertes ; null = pas de formulaire. */
export type EmailCalcul = { site: string; lettre: string | null } | null

export function CalculImage({ modeles, liens, email = null }: { modeles: ModeleCalcul[]; liens: { href: string; texte: string }[]; email?: EmailCalcul }) {
  const [recul, setRecul] = useState(3)
  const [po, setPo] = useState(100)
  const [rapport, setRapport] = useState(1.2)
  const l = recul / rapport
  const besoin = recul / largeur(po)
  const choix = choisirModeles(modeles, recul, po)
  return (
    <section className="calc-image" id="calcul-image" aria-labelledby="calcul-image-titre">
      <p className="g-eti" id="calcul-image-titre">
        Calculez votre image
      </p>
      <div className="champs">
        <div className="reglage">
          <label htmlFor="ci-recul">
            Recul objectif-mur <output htmlFor="ci-recul">{mOuCm(recul)}</output>
          </label>
          <input id="ci-recul" type="range" min="0.3" max="6" step="0.05" value={recul} onChange={(e) => setRecul(Number(e.target.value))} />
        </div>
        <div className="reglage">
          <label htmlFor="ci-po">
            Taille d’image voulue <output htmlFor="ci-po">{po} pouces</output>
          </label>
          <input id="ci-po" type="range" min="60" max="150" step="5" value={po} onChange={(e) => setPo(Number(e.target.value))} />
        </div>
        <fieldset className="ci-rapports">
          <legend>Rapport de projection de votre modèle</legend>
          {RAPPORTS.map((r) => (
            <label key={r} className={r === rapport ? 'actif' : undefined}>
              <input type="radio" name="ci-rapport" checked={r === rapport} onChange={() => setRapport(r)} />
              {fr(r, r < 1 ? 2 : 1).replace(/,0$/, '')}:1
            </label>
          ))}
        </fieldset>
      </div>
      <div className="ci-res" aria-live="polite">
        <div className="ci-ligne">
          À {mOuCm(recul)} avec {fr(rapport, rapport < 1 ? 2 : 1).replace(/,0$/, '')}:1 : <strong>{pouces(l)} pouces</strong> ({fr(l)} × {fr((l * 9) / 16)} m).
        </div>
        <div className="ci-ligne">
          Pour {po} pouces avec ce rapport : <strong>{mOuCm(largeur(po) * rapport)} de recul</strong>.
        </div>
        <div className="ci-ligne doux petit">
          Pour {po} pouces à {mOuCm(recul)}, cherchez un rapport proche de {fr(besoin)}:1 sur la fiche officielle. Calcul : largeur = recul ÷ rapport, image 16:9.
        </div>
      </div>
      <div className="ci-modeles">
        <p className="ci-sous">
          {choix.length ? `${choix.length === 1 ? 'Le modèle noté' : `Les ${choix.length} modèles les mieux notés`} pour ${po} pouces à ${mOuCm(recul)}` : `Aucun modèle noté ne donne ${po} pouces à ${mOuCm(recul)}`}
        </p>
        {choix.map((m) => (
          <div className="g-carte" key={m.id}>
            <Link className="g-carte-photo" href={m.href} tabIndex={-1} aria-hidden="true">
              {m.img ? <Image src={m.img} alt="" width={160} height={120} loading="lazy" unoptimized /> : null}
            </Link>
            <div className="g-carte-corps">
              <Link className="g-carte-nom" href={m.href}>
                {m.nom}
              </Link>
              <span className="g-carte-note">{m.note}</span>
              <span className="g-carte-prix">
                <strong>{m.prix}</strong> {m.chez}, {m.releve}
              </span>
              <span className="g-carte-actions">
                <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={m.go}>
                  {m.voir}
                </a>
                {m.alerte && (
                  <a className="alerte-lien" href={m.alerte}>
                    Alerte prix
                  </a>
                )}
              </span>
            </div>
          </div>
        ))}
        <p className="doux petit">
          {choix.length ? 'Liens partenaires : commission pour le site, même prix pour vous. ' : 'Changez le recul ou la taille, ou parcourez les modèles par recul : '}
          {liens.map((x, i) => (
            <span key={x.href}>
              {i ? ' · ' : ''}
              <Link href={x.href}>{x.texte}</Link>
            </span>
          ))}
        </p>
      </div>
      {email && choix.length > 0 && (
        <div className="alerte" id="calcul-email">
          <h3 className="alerte-titre">Recevoir {choix.length === 1 ? 'ce modèle' : `ces ${choix.length} modèles`} par e-mail</h3>
          <p>
            Pour votre pièce ({po} pouces à {mOuCm(recul)}) : {choix.map((m) => m.nom).join(', ')}, avec leur note et leur prix du jour, en un seul e-mail. Ou bien un e-mail seulement quand l’un d’eux baisse vraiment de prix.
          </p>
          <AlerteForm
            key={choix.map((m) => m.id).join(',')}
            outil="comparatif"
            outils={['comparatif', 'offres-flash']}
            libelles={{ comparatif: 'ces modèles et leur prix du jour, une seule fois (aucun abonnement)', 'offres-flash': 'un e-mail seulement quand l’un d’eux baisse vraiment de prix' }}
            cible={cibleSelection(choix.map((m) => m.id))}
            site={email.site}
            lettre={email.lettre}
            bouton="Recevoir par e-mail"
          />
        </div>
      )}
    </section>
  )
}
