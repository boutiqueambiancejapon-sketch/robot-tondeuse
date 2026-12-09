/**
 * Bandes de conversion de l'accueil du gabarit C (propriétaire, 08/12/2026 : « c'est plat, 0 CRO »), activées par
 * `profil.accueilCro` (données seulement, pour éviter les imports en boucle) : modèle conseillé dans le premier tiers,
 * choix par public en photos ; en fin de page, 3 modèles avec envoi par e-mail, alerte prix du modèle conseillé (si les
 * alertes sont ouvertes) et crédits des photos. Sans `accueilCro`, l'accueil du site ne change pas.
 */
import Link from 'next/link'
import type { AccueilCroC } from '@/lib/gc/profil'
import type { FichesSite } from '@/niches/types'
import { AlertePrix, alertePrixVisible } from '@/components/alertes/Alertes'
import { RecoListe, TroisListe, choixReco } from './HubCro'
import { Photo, creditsAmbiance, type PhotoAmbiance } from './Ambiance'
import { insecables } from '@/lib/gc/insecables'

export function TeteBande({ titre, sous, photo, id }: { titre: string; sous?: string; photo?: PhotoAmbiance; id?: string }) {
  return (
    <div className="lt-tete">
      <div>
        <h2 id={id}>{insecables(titre)}</h2>
        {sous ? <p>{sous}</p> : null}
      </div>
      {photo ? <Photo p={photo} className="lt-arche" sizes="120px" /> : null}
    </div>
  )
}

export function AccueilCroDebut({ f, a }: { f: FichesSite; a: AccueilCroC }) {
  const items = a.items(f)
  return (
    <>
      {choixReco(f, items) ? (
        <section className="lt-bande lt-b1" aria-labelledby="conseille-titre">
          <div className="wrap">
            <TeteBande id="conseille-titre" titre={a.conseil.titre} sous={a.conseil.sous} photo={a.conseil.photo} />
            <RecoListe f={f} items={items} />
          </div>
        </section>
      ) : null}
      {a.pourQui.length ? (
        <section className="lt-bande lt-b3" aria-labelledby="pour-qui-titre">
          <div className="wrap">
            <TeteBande id="pour-qui-titre" titre="Pour qui cherchez-vous ?" />
            <div className="lt-photos3">
              {a.pourQui.map((q) => (
                <Link key={q.href} className="lt-ph3" href={q.href}>
                  <Photo p={q.photo} sizes="(min-width: 900px) 30vw, 90vw" />
                  <span>
                    <b>{q.titre}</b>
                    <small>{q.texte}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

export function AccueilCroFin({ f, a }: { f: FichesSite; a: AccueilCroC }) {
  const items = a.items(f)
  const r = choixReco(f, items)
  const alerte = r && alertePrixVisible(r.x.p.id)
  const photos = [...a.photos, a.conseil.photo, ...a.pourQui.map((q) => q.photo), ...(alerte && a.photoAlerte ? [a.photoAlerte] : [])].filter((p): p is PhotoAmbiance => Boolean(p))
  return (
    <>
      <section className="lt-bande lt-b1">
        <div className="wrap">
          <TroisListe f={f} items={items} titre={a.troisTitre} />
        </div>
      </section>
      {r && alerte ? (
        <section className="lt-bande lt-b2 lt-alerte-bande">
          <div className="wrap lt-deux">
            <AlertePrix id={r.x.p.id} />
            {a.photoAlerte ? <Photo p={a.photoAlerte} className="lt-alerte-ph" /> : null}
          </div>
        </section>
      ) : null}
      {photos.length ? <p className="wrap lt-credits">{creditsAmbiance(photos)}</p> : null}
    </>
  )
}
