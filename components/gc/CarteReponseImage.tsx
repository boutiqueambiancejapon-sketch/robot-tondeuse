/**
 * Image « carte réponse » placée sous le H1 (règle du 08/12/2026) : carrée sur iPhone, large au-delà, même dessin que
 * l'image de partage. Sert aux guides et aux pages facettes « Meilleur … » ; `jsonLd` ajoute l'ImageObject de la page.
 */
import { altCarteReponse, CARTE_REPONSE_TAILLE, cheminCarteReponse, FORMATS_CARTE, type CarteReponse } from '@/lib/gc/carte-reponse'

/** Dossier de l'aperçu statique (APERCU_BASE) : next/image ne l'ajoute pas à une adresse en texte (même règle que lib/gc/cartes.ts). */
const BASE_APERCU = process.env.APERCU_BASE && /^\/[a-z0-9-]+$/.test(process.env.APERCU_BASE) ? process.env.APERCU_BASE : ''

export function CarteReponseImage({ slug, carte, jsonLd }: { slug: string; carte: CarteReponse; jsonLd?: { siteUrl: string } }) {
  const alt = altCarteReponse(carte)
  const url = cheminCarteReponse(slug)
  return (
    <>
      <picture>
        <source media="(max-width: 640px)" srcSet={`${BASE_APERCU}${cheminCarteReponse(slug, 'carre')}`} width={FORMATS_CARTE.carre.width} height={FORMATS_CARTE.carre.height} />
        {/* <picture> : next/image ne gère pas deux formats d'image. */}
        <img className="g-carte-reponse" src={`${BASE_APERCU}${url}`} alt={alt} width={CARTE_REPONSE_TAILLE.width} height={CARTE_REPONSE_TAILLE.height} fetchPriority="high" />
      </picture>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ImageObject', url: `${jsonLd.siteUrl}${url}`, contentUrl: `${jsonLd.siteUrl}${url}`, width: 1200, height: 630, caption: alt }).replace(/</g, '\\u003c') }}
        />
      )}
    </>
  )
}
