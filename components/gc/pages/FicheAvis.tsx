/**
 * Blocs de la fiche « page avis » du gabarit C (propriétaire, 07/12/2026) : en-tête (H1 « Avis … », ligne des sources,
 * note, pastilles), points forts et défauts, « Faut-il acheter … ? » et tests publiés par la presse. Textes : lib/gc/avis.ts.
 * Le mot « test » n'apparaît que dans la section presse ; jamais d'essai du site.
 */
import { profilC, rangC } from '@/lib/gc/profil'
import { prixV2 } from '@/lib/gc/v2'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import { datePresse, du, fautAcheterC, insecable, le, pastillesC, pointsC, sourceLigneC } from '@/lib/gc/avis'
import { dateFr, euros, noteFr } from '@/lib/ga/format'
import type { FichesSite, TestPresse } from '@/niches/types'
import { Non, Oui } from '../Pop'
import { insecables } from '@/lib/gc/insecables'
import { fx } from '@/lib/i18n/langue'

export function EnteteAvis({ f, x, presse }: { f: FichesSite; x: ProduitA; presse: TestPresse[] }) {
  const ligne = sourceLigneC(x, presse)
  const r = rangC(f, x, produitsA(f))
  const P = profilC()
  const prix = prixV2(f, x.p)
  const chiffres = P.chiffresFiche ? P.chiffresFiche(f, x) : prix !== null ? [{ label: fx('Prix du jour', 'Prijs van vandaag'), valeur: euros(prix) }] : []
  return (
    <div className="fh-titre">
      <div className="marque doux">{x.p.marque}</div>
      <h1>{f.bareme.criteres.length === 0 && !presse.length ? fx(`${insecables(x.nom)} : prix, points forts et défauts`, `${x.nom}: prijs, plus- en minpunten`) : fx(`Avis ${insecables(x.nom)}`, `${x.nom}: prijs, plus- en minpunten`)}</h1>
      {ligne && <p className="fh-sources doux">{ligne}</p>}
      {/* Chiffres clés en pastilles (propriétaire, 09/12) : note, prix et chiffres publiés du profil du site. */}
      <ul className="fh-cles" aria-label={fx('Chiffres clés', 'Kerncijfers')}>
        {x.note.note !== null && (
          <li className="cle cle-note">
            <small>Note</small>
            <b className="num">{noteFr(x.note.note)}/10</b>
          </li>
        )}
        {chiffres.map((c) => (
          <li key={c.label} className="cle">
            <small>{c.label}</small>
            <b className="num">{insecables(c.valeur)}</b>
          </li>
        ))}
      </ul>
      {/* Site sans barème (Quelle TV choisir au lancement) : aucune ligne sur la note. */}
      {f.bareme.criteres.length > 0 && (
      <p className="fh-note doux">
        {insecables(x.note.note !== null ? (r.rang ? `${r.rang === 1 ? '1er' : `${r.rang}e`} sur ${r.n} ${r.nom}` : 'Noté au barème du site') : fx('Pas de note : trop de chiffres non publiés', 'Geen score: te veel cijfers niet gepubliceerd'))}
        {x.note.note !== null && <span className="fiab">Fiabilité {x.note.confiance}&nbsp;%</span>}
      </p>
      )}
      <ul className="pastilles" aria-label={fx('Points clés', 'Kernpunten')}>
        {pastillesC(x).map((p) => (
          <li key={p}>{insecables(p.charAt(0).toUpperCase() + p.slice(1))}</li>
        ))}
      </ul>
    </div>
  )
}

export function PointsAvis({ f, x }: { f: FichesSite; x: ProduitA }) {
  const { forts, defauts } = pointsC(f, x)
  if (!forts.length && !defauts.length) return null
  return (
    <section className="fh-points" aria-labelledby="points">
      <h2 id="points">{fx('Quels sont ses points forts et ses défauts\u00a0?', 'Wat zijn de sterke punten en de minpunten?')}</h2>
      <div className="pf">
        {forts.length > 0 && (
          <ul className="pf-liste pf-plus" aria-label={fx('Points forts', 'Sterke punten')}>
            {forts.map((t) => (
              <li key={t}>
                <Oui />
                <span>{insecables(t)}</span>
              </li>
            ))}
          </ul>
        )}
        {defauts.length > 0 && (
          <ul className="pf-liste pf-moins" aria-label={fx('Défauts', 'Minpunten')}>
            {defauts.map((t) => (
              <li key={t}>
                <Non />
                <span>{insecables(t)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/** Une phrase, ou plusieurs séparées par « ; » (profils de dormeur) : la carte les affiche en liste. */
function Profils({ t }: { t: string[] }) {
  const maj = (y: string) => insecable(y.charAt(0).toUpperCase() + y.slice(1))
  if (t.length === 1) return <p>{maj(t[0])}.</p>
  return (
    <ul className="puces">
      {t.map((y) => (
        <li key={y}>{maj(y)}</li>
      ))}
    </ul>
  )
}

export function AcheterAvis({ f, x, pour, contre }: { f: FichesSite; x: ProduitA; pour: string | null; contre: string | null }) {
  const a = fautAcheterC(f, x)
  const decoupe = (t: string | null) => (t ? t.split(' ; ').map((y) => y.trim().replace(/\.$/, '')).filter(Boolean) : [])
  // Le modèle moins cher et mieux noté est déjà cité dans la réponse : pas une deuxième fois dans « Évitez-le si ».
  const oui = decoupe(pour)
  const non = decoupe(contre).filter((y) => !(a.comparaison && /^vous voulez dépenser moins/i.test(y)))
  return (
    <section className="sect" aria-labelledby="acheter">
      <h2 id="acheter">{fx(`Faut-il acheter ${le(x.nom)}\u00a0?`, `De ${x.nom} kopen?`)}</h2>
      <p className="marge">
        {insecables(a.intro)}
        {a.comparaison ? ` ${insecables(a.comparaison)}` : ''}
      </p>
      {(oui.length > 0 || non.length > 0) && (
        <div className="pourqui">
          {oui.length > 0 && (
            <div className="pq pq-oui">
              <h3>
                <Oui />
                {fx('Achetez-le si', 'Koop hem als')}
              </h3>
              <Profils t={oui} />
            </div>
          )}
          {non.length > 0 && (
            <div className="pq pq-non">
              <h3>
                <Non />
                {fx('Évitez-le si', 'Laat hem liggen als')}
              </h3>
              <Profils t={non} />
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export function PresseAvis({ x, presse }: { x: ProduitA; presse: TestPresse[] }) {
  if (!presse.length) return null
  return (
    <section className="sect" aria-labelledby="presse">
      <h2 id="presse">Que disent les tests {du(x.nom)}&nbsp;?</h2>
      <ul className="presse">
        {presse.map((t) => {
          const pub = datePresse(t.date)
          return (
            <li key={t.url}>
              <div className="presse-tete">
                <b>{t.media}</b>
                {t.note && <span className="presse-note num">{t.note}</span>}
              </div>
              <p>{t.resume}</p>
              <p className="presse-pied doux">
                <a href={t.url} rel="nofollow noopener noreferrer" target="_blank">
                  Lire le test sur {t.media}
                </a>
                {pub ? ` · publié ${/^\d/.test(pub) ? 'le ' : 'en '}${pub}` : ''} · lu le {dateFr(t.lu_le)}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
