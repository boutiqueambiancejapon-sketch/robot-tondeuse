/**
 * VariantesGamme — choix de la version sur une page de gamme (avis MDX dont `base` liste plusieurs robots).
 * Une pastille par version, un panneau par version (photo, surface, pente, note, prix daté ou « hors stock », bouton marchand).
 * Sans JavaScript : l'ancre #v=<id> (id du panneau) affiche la bonne version par :target ; sinon la première.
 * VarianteHash refait la même chose quand l'adresse change sans rechargement (lien interne de Next).
 */
import { NoteSur10 } from '@/components/v2/gabarits/NoteSur10'
import { VignetteProduit } from '@/components/v2/gabarits/VignetteProduit'
import { BoutonAchat, PrixRobot } from '@/components/v2/collection/PrixRobot'
import { ancreVariante, texteGuidage, type RobotBase } from '@/lib/avis-base'
import { nomRobot } from '@/lib/radar'
import { achatDe, prixDe } from '@/lib/server/collection-robots'
import { hrefRobot } from '@/lib/server/avis-base'
import { produitGabarit } from '@/lib/server/photos-produits'
import { VarianteHash } from './VarianteHash'

const nf = new Intl.NumberFormat('fr-FR')

/** Libellé court d'une version : le modèle sans les mots communs à toute la gamme (« X430 », « 5000 »). */
export function libellesCourts(modeles: string[]): string[] {
  const mots = modeles.map((m) => m.split(' '))
  let commun = 0
  while (mots.every((m) => m.length > commun + 1 && m[commun] === mots[0][commun])) commun++
  return mots.map((m) => m.slice(commun).join(' '))
}

export function VariantesGamme({ robots, slug }: { robots: RobotBase[]; slug: string }) {
  if (robots.length < 2) return null
  const courts = libellesCourts(robots.map((r) => r.modele))
  const pastilles = robots.map((r, i) => ({ r, court: courts[i] })).sort((a, b) => (a.r.surface_m2 ?? 0) - (b.r.surface_m2 ?? 0))
  return (
    <section className="vg" id="vg" aria-labelledby="vg-titre">
      <h2 id="vg-titre" className="g-h2">
        {robots.length} versions : choisissez la vôtre
      </h2>
      {robots.map((r) => {
        const g = produitGabarit(r)
        const autre = hrefRobot(r.id)
        const propre = autre && autre.split('#')[0] !== `/${slug}` ? autre : null
        return (
          <div className="vg-panneau" id={ancreVariante(r.id)} key={r.id}>
            <nav className="vg-pastilles" aria-label="Versions de la gamme">
              {pastilles.map((p) => (
                <a key={p.r.id} href={`#${ancreVariante(p.r.id)}`} aria-current={p.r.id === r.id ? 'true' : undefined}>
                  {p.court}
                </a>
              ))}
            </nav>
            <div className="vg-corps">
              <VignetteProduit nom={nomRobot(r)} marque={r.marque} photo={g.photo ?? null} sizes="96px" />
              <div>
                <h3 className="vg-nom">{nomRobot(r)}</h3>
                <p className="g-meta">
                  {[r.surface_m2 ? `jusqu’à ${nf.format(r.surface_m2)} m²` : null, r.pente_pct ? `pente ${r.pente_pct} %` : null, r.guidage ? texteGuidage(r.guidage) : null]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                <div className="cr-carte__ligne">
                  <NoteSur10 note={g.note} taille="s" />
                  <PrixRobot achat={achatDe(r)} prix={prixDe(r)} />
                </div>
              </div>
            </div>
            <BoutonAchat achat={achatDe(r)} place="gamme-version" className="vg-achat" />
            {propre ? (
              <a className="g-ghost" href={propre}>
                Lire l’avis de cette version
              </a>
            ) : null}
          </div>
        )
      })}
      <p className="g-meta">La note détaillée ci-dessous porte sur le {nomRobot(robots[0])}. Celle de chaque version est dans sa case.</p>
      <VarianteHash />
    </section>
  )
}
