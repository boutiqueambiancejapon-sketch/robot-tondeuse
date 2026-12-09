/**
 * Page de la catégorie « accessoires » (hub ou sous-page), commune à tous les gabarits : texte rédigé de la niche,
 * liste calculée depuis le relevé Amazon, tableau des mesures publiées des produits du site, FAQ et sources.
 */
import Link from 'next/link'
import { concerne, type PageServie } from '@/lib/accessoires/pages'
import type { Principal } from '@/lib/accessoires/types'
import { CarteAccessoire } from './CarteAccessoire'
import { TableauMesures } from './TableauMesures'
import { FaqQuestions } from '@/components/faq/Faq'

export function PageAccessoire({ s, soeurs, principaux, jour, jsonLd }: { s: PageServie; soeurs: PageServie[]; principaux: Principal[]; jour: string | null; jsonLd: object[] }) {
  const { r, p, articles } = s
  const hub = soeurs.find((x) => x.hub)
  const autres = soeurs.filter((x) => x !== s && x.indexable)
  return (
    <main id="main-content" className="acc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <nav className="acc-ariane" aria-label="Fil d’Ariane">
        <Link href="/">Accueil</Link>
        {!s.hub && hub && <> › <Link href={`/${hub.p.slug}`}>{hub.p.court}</Link></>}
        {' › '}<span aria-current="page">{p.court}</span>
      </nav>
      <h1>{p.titre}</h1>
      {p.intro.slice(0, 1).map((t) => <p key={t} className="acc-chapo">{t}</p>)}
      <section className="acc-retenir" aria-label="À retenir">
        <h2>À retenir</h2>
        <ul className="puces">{p.retenir.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      {p.intro.slice(1).map((t) => <p key={t}>{t}</p>)}
      <section>
        <h2>{`${r.des.charAt(0).toUpperCase()}${r.des.slice(1)} sur Amazon${articles.length ? ` : ${articles.length} modèle${articles.length > 1 ? 's' : ''} relevé${articles.length > 1 ? 's' : ''}` : ''}`}</h2>
        {articles.length ? (
          <>
            <p className="acc-doux">Du plus vendu au moins vendu sur Amazon.fr. Mesures lues dans le titre du vendeur : ce sont souvent les cotes extérieures. Lien partenaire : une commission nous est versée si vous achetez, sans changer votre prix.</p>
            <ul className="acc-grille">{articles.map((a) => <CarteAccessoire key={a.asin} a={a} jour={jour} libelle={r.libelleCompat ?? 'Convient à'} />)}</ul>
          </>
        ) : (
          <p>La liste se remplit au prochain relevé de nuit. En attendant, les conseils ci-dessous restent valables.</p>
        )}
      </section>
      {r.compat && <TableauMesures r={r} articles={articles} principaux={principaux.filter((x) => concerne(p, x))} marque={p.filtre?.marque} />}
      {/* Sections en bandes numérotées à fonds alternés (règle du rythme, 09/12/2026) : jamais une suite de sections nues. */}
      {p.sections.map((x, i) => (
        <section key={x.h2} className={`acc-bande acc-bande-${i % 2 ? 'b' : 'a'}`}>
          <span className="g-num acc-num" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h2>{x.h2}</h2>
          {x.paragraphes.map((t) => <p key={t}>{t}</p>)}
          {x.liste && <ul className="puces">{x.liste.map((t) => <li key={t}>{t}</li>)}</ul>}
        </section>
      ))}
      {(autres.length > 0 || p.liens?.length) && (
        <section>
          <h2>Pages voisines</h2>
          <ul className="acc-liens">
            {autres.map((x) => <li key={x.p.slug}><Link href={`/${x.p.slug}`}>{x.p.titre}</Link></li>)}
            {p.liens?.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
        </section>
      )}
      <section>
        <h2>Questions fréquentes</h2>
        <FaqQuestions items={p.faq} classe="acc-faq" />
      </section>
      {p.sources?.length ? (
        <section className="acc-sources">
          <h2>Sources</h2>
          <ul className="puces">{p.sources.map((x) => <li key={x.label}>{x.label}, lu le {new Date(x.lu_le).toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' })}</li>)}</ul>
        </section>
      ) : null}
    </main>
  )
}
