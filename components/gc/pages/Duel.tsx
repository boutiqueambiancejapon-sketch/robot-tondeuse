/**
 * Duel « X ou Y » du gabarit C, à /comparatif/<a>-vs-<b> (lib/gc/duels.ts) : fil d'Ariane jusqu'au thème Comparer,
 * H1, chapô, « En bref », tableau côte à côte, sections calculées, prix datés avec boutons /go/ (sponsored).
 * JSON-LD Article et BreadcrumbList, fidèles au texte affiché. Rendu côté serveur, sans JS.
 */
import { mentionLiens } from '@/lib/gc/profil'
import Image from 'next/image'
import Link from 'next/link'
import type { ProduitA } from '@/lib/ga/donnees'
import { photos } from '@/lib/gc/cartes'
import type { DuelTexte } from '@/lib/gc/duels'
import { adresseDuel } from '@/lib/gc/duels'
import { GUIDES, NOM_GUIDES } from '@/lib/gc/adresse-guides'
import { fx } from '@/lib/i18n/langue'
import { jsonScript } from '@/lib/gc/jsonld'
import type { ThemeGuidesC } from '@/lib/gc/types'
import { euros } from '@/lib/ga/donnees'
import { chez, voir, type OffreV2 } from '@/lib/gc/v2'
import { Sections } from './Liste'
import { EnBrefGuide } from './GuideParties'
import { insecables } from '@/lib/gc/insecables'

/** Les deux modèles face à face, photo de la fiche (règle du 07/12/2026 : aucune page sans image). */
function FaceAFace({ a, b }: { a: ProduitA; b: ProduitA }) {
  return (
    <div className="duel-face">
      {[a, b].map((x) => {
        const img = photos(x)[0]
        return (
          <Link key={x.p.id} className="duel-face-m" href={x.href}>
            {img ? <Image src={img.src} alt={`${x.nom}, photo ${img.source}`} width={240} height={180} unoptimized /> : null}
            <b>{x.nom}</b>
          </Link>
        )
      })}
    </div>
  )
}

type Props = { t: DuelTexte; theme: ThemeGuidesC | null; classement: { href: string; label: string }; siteUrl: string; siteName: string; jour: string; /** Bas de page (bloc « Tout sur <Marque> »). */ apres?: React.ReactNode }

function Achat({ nom, href, offres }: { nom: string; href: string; offres: OffreV2[] }) {
  const o = offres[0]
  return (
    <div className="g-achat">
      <Link className="g-achat-produit" href={href}>
        <b>{nom}</b>
      </Link>
      {o ? (
        <>
          <p className="g-achat-prix">
            <strong>{euros(o.prix as number)}</strong> {chez(o.marchand)}
          </p>
          <a className="btn btn-achat" rel="sponsored nofollow noopener" target="_blank" href={o.go}>
            {voir(o.marchand)}
          </a>
        </>
      ) : (
        <p className="g-achat-prix">Hors stock chez nos marchands au dernier relevé.</p>
      )}
    </div>
  )
}

export function jsonLdDuel(t: DuelTexte, theme: ThemeGuidesC | null, siteUrl: string, siteName: string, jour: string) {
  const url = `${siteUrl}${adresseDuel(t.d)}`
  const editeur = { '@type': 'Organization', name: siteName, url: siteUrl }
  const ariane = [{ name: fx('Accueil', 'Home'), item: siteUrl }, { name: NOM_GUIDES, item: `${siteUrl}/${GUIDES}` }, ...(theme ? [{ name: theme.nom, item: `${siteUrl}/${GUIDES}/${theme.slug}` }] : []), { name: t.h1, item: url }]
  return [
    { '@context': 'https://schema.org', '@type': 'Article', headline: t.h1, description: t.description, dateModified: jour, author: editeur, publisher: editeur, mainEntityOfPage: { '@type': 'WebPage', '@id': url }, url, inLanguage: 'fr-FR', about: [t.a, t.b].map((x) => ({ '@type': 'Product', name: x.nom, url: `${siteUrl}${x.href}` })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: ariane.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) },
  ]
}

export function DuelC({ t, theme, classement, siteUrl, siteName, jour, apres }: Props) {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonScript(jsonLdDuel(t, theme, siteUrl, siteName, jour)) }} />
      <div className="wrap">
        <nav className="ariane" aria-label="Fil d’Ariane">
          <Link href="/">{fx('Accueil', 'Home')}</Link> / <Link href={`/${GUIDES}`}>{NOM_GUIDES}</Link>
          {theme && (
            <>
              {' '}
              / <Link href={`/${GUIDES}/${theme.slug}`}>{theme.nom}</Link>
            </>
          )}
        </nav>
        <header className="g-tete">
          <h1>{insecables(t.h1)}</h1>
          <p className="chapo">{t.chapo}</p>
          <p className="maj">Chiffres des fiches officielles, prix relevés chez les marchands. Aucun des deux n’a été essayé par le site.</p>
        </header>
        <FaceAFace a={t.a} b={t.b} />
        <EnBrefGuide points={t.bref} />
        <section className="sect">
          <h2>Quelles différences sur la fiche technique ?</h2>
          <div className="defile">
            <table className="tableau">
              <thead>
                <tr>
                  <th scope="col">Caractéristique</th>
                  <th scope="col">
                    <Link href={t.a.href}>{t.a.nom}</Link>
                  </th>
                  <th scope="col">
                    <Link href={t.b.href}>{t.b.nom}</Link>
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.lignes.map((l) => (
                  <tr key={l.label}>
                    <th scope="row">{l.label}</th>
                    <td>{l.a}</td>
                    <td>{l.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <Sections sections={t.sections} />
        <section className="sect">
          <h2>Où les acheter ?</h2>
          <div className="duel-achats">
            <Achat nom={t.a.nom} href={t.a.href} offres={t.offresA} />
            <Achat nom={t.b.nom} href={t.b.href} offres={t.offresB} />
          </div>
          <p className="part">{mentionLiens([...t.offresA, ...t.offresB].map((o) => o.marchand))}</p>
        </section>
        <p className="sect">
          Voir aussi : la fiche du <Link href={t.a.href}>{t.a.nom}</Link>, celle du <Link href={t.b.href}>{t.b.nom}</Link> et <Link href={classement.href}>{classement.label}</Link>.
        </p>
        {apres}
      </div>
    </main>
  )
}
