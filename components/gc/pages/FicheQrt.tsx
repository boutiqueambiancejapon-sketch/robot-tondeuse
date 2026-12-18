/**
 * Blocs de QRT ajoutés à la fiche d'avis du gabarit C (/avis-<id> et pages de gamme), repris de l'ancien rendu
 * (components/v2/avis-base/AvisBase.tsx) pour ne rien perdre au changement de gabarit (propriétaire, 19/12/2026) :
 * signature datée, versions de la gamme avec leur prix et leur bouton, questions de gamme, radar face à la base,
 * pièces Navimow, rivaux proches, carte auteur. Server Component.
 */
import { AuthorByline } from '@/components/ui/AuthorByline'
import { AuthorCard } from '@/components/ui/AuthorCard'
import { VariantesGamme } from '@/components/v2/gamme/VariantesGamme'
import { RadarFiche } from '@/components/v2/radar/RadarFiche'
import { Alternatives } from '@/components/v2/gabarits/Alternatives'
import { AccessoiresNavimow } from '@/components/v2/avis-base/AccessoiresNavimow'
import { dateModif, lotDe, au, type RobotBase } from '@/lib/avis-base'
import { introGamme, questionsGamme } from '@/lib/avis-gamme-texte'
import { concurrentsParDefaut, nomRobot } from '@/lib/radar'
import { BASE, gammeDe, hrefRobot, robotDe } from '@/lib/server/avis-base'
import { produitGabarit } from '@/lib/server/photos-produits'
import { niche } from '@/niche.config'
import type { ExtrasFicheC } from './Fiche'

const nf = new Intl.NumberFormat('fr-FR')

export function extrasFicheQrt(slug: string): ExtrasFicheC {
  const r = robotDe(slug)
  if (!r) return {}
  const g = gammeDe(slug)
  const versions = g?.robots ?? [r]
  const publie = g?.publie_le ?? lotDe(r.id)?.publie_le ?? r.prix_lu_le ?? ''
  const modifie = versions.map((x) => dateModif(x, publie)).sort().at(-1) ?? publie
  const auteur = { slug: niche.author.slug || 'auteur', nom: niche.author.name || 'Auteur' }
  // Rivaux hors de la gamme : une autre version du même robot n'est pas une alternative (même règle qu'avant).
  const rivaux = (concurrentsParDefaut(r, BASE, 6) as RobotBase[]).filter((x) => !g?.ids.includes(x.id)).slice(0, 3)
  const nom = nomRobot(r)
  return {
    signature: publie ? <AuthorByline authorSlug={auteur.slug} authorName={auteur.nom} publishedAt={publie} updatedAt={modifie} /> : null,
    gamme: g ? (
      <section className="sect v2" aria-label={`Versions ${g.nom}`}>
        <p>{introGamme(g.nom, g.robots).join(' ')}</p>
        <VariantesGamme robots={g.robots} slug={`avis-${g.id}`} />
        {questionsGamme(g.nom, g.robots).map((q) => (
          <div key={q.q}>
            <h3>{q.q}</h3>
            <p>{q.a}</p>
          </div>
        ))}
      </section>
    ) : null,
    complements: (
      <div className="v2">
        {/navimow/i.test(r.marque) ? <AccessoiresNavimow modele={r.modele} nom={nom} /> : null}
        <RadarFiche robots={versions} />
        <Alternatives
          id="rivaux"
          titre={`Rivaux proches ${au(nom)}`}
          items={rivaux.map((x) => {
            const ecart = x.prix_eur && r.prix_eur ? x.prix_eur - r.prix_eur : null
            return {
              produit: produitGabarit(x, hrefRobot(x.id)),
              gain: ecart !== null && ecart < 0 ? `${nf.format(-ecart)} € moins cher (prix public)` : undefined,
              perte: ecart !== null && ecart > 0 ? `${nf.format(ecart)} € plus cher (prix public)` : undefined,
            }
          })}
        />
      </div>
    ),
    fin: (
      <section className="sect" aria-label="Auteur">
        <AuthorCard authorSlug={auteur.slug} authorName={auteur.nom} bio={niche.author.bio || ''} variant="inline" />
      </section>
    ),
  }
}
