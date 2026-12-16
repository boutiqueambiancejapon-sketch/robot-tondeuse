/**
 * Bloc « source citable » (propriétaire, 16/12/2026), un seul composant pour tous les sites du moteur produits.
 * Le tableau (ou le graphique passé en `children`) est rendu côté serveur : visible sans JS et indexable. Sous le bloc :
 * « Données relevées le … » tiré des données, puis la petite île BoutonsCitable (Copier le tableau, Intégrer, Citer).
 * JSON-LD Dataset (CC BY 4.0). Règles : variables CSS seulement (app/citable.css), aucune image native.
 */
import type { ReactNode } from 'react'
import { niche } from '@/niche.config'
import { langueActive } from '@/lib/i18n/langue'
import { codeIntegrer, datasetJsonLd, libellesCitable, mentionReleve, phraseCiter, tableauHtml, tableauTexte, type JeuCitable } from '@/lib/citable'
import { BoutonsCitable } from './BoutonsCitable'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${niche.domain}`).replace(/\/$/, '')

export function SourceCitable({ jeu, chemin, children, titre = true }: { jeu: JeuCitable; chemin: string; children?: ReactNode; titre?: boolean }) {
  if (!jeu.lignes.length) return null
  const langue = langueActive()
  const c = {
    site: niche.siteName,
    url: `${SITE_URL}${chemin === '/' ? '' : chemin}`,
    langue,
  }
  const t = libellesCitable(langue)
  return (
    <figure className="citable">
      {titre && <figcaption className="citable-titre">{jeu.titre}</figcaption>}
      {children ?? (
        <div className="defile">
          <table className="tableau citable-tableau">
            <thead>
              <tr>
                {jeu.colonnes.map((x) => (
                  <th key={x} scope="col">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jeu.lignes.map((l, i) => (
                <tr key={i}>
                  {l.map((x, k) =>
                    k === 0 ? (
                      <th key={k} scope="row">
                        {x}
                      </th>
                    ) : (
                      <td key={k}>{x}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="citable-releve">
        {mentionReleve(jeu, langue)}. {jeu.description}
      </p>
      <BoutonsCitable html={tableauHtml(jeu, c)} texte={tableauTexte(jeu, c)} integrer={codeIntegrer(jeu, c)} citer={phraseCiter(jeu, c)} t={t} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(datasetJsonLd(jeu, { ...c, siteUrl: SITE_URL })).replace(/</g, '\\u003c'),
        }}
      />
    </figure>
  )
}
