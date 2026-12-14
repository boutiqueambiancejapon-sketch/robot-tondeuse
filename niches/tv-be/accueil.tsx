/**
 * Accueil de Quelle TV choisir, page d'autorité (propriétaire, 13/12/2026, ~/docs/regles-usine.md) : titre + Zap en
 * grand + photo de salon, temps fort de saison choisi par la date (lib/saisons.ts), « Trouvez la vôtre » et calcul de
 * distance, carrousel de cartes compactes, 4 scènes de vie en photo, pages piliers, duel Coolblue / Vanden Borre,
 * guides, alerte prix (si ouverte), crédits. Fonds alternés. Tous les chiffres viennent du relevé du jour.
 */
import Link from 'next/link'
import type { BlocsAccueil } from '@/lib/gc/profil'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite } from '../types'
import { Photo } from '@/components/gc/Ambiance'
import { Zap } from '@/components/tv-be/Zap'
import { Recul } from '@/components/tv-be/Recul'
import { euros } from '@/lib/ga/format'
import { produitsA } from '@/lib/ga/donnees'
import { tempsFort } from '@/lib/saisons'
import { L, cleTaille, duelEnseignes, inch, jourFr, liensTailles, moinsChere, nb, prixJour } from './outils'
import { photoTv } from './photos'
import { Achat, Alerte, Duel, Guides, Piliers, Scenes } from './accueil-blocs'

/** Textes des temps forts utiles à une TV ; les autres (rentrée, fête des mères) gardent l'accueil normal. */
/** Temps fort du jour qui a un texte pour ce site, ou null (accueil normal). */
const saison = () => {
  const t = tempsFort()
  return t && SAISONS[t.cle] ? SAISONS[t.cle]! : null
}
const photoSaison = (s: { photo?: 'noel' }) => photoTv(s.photo ?? 'canape')

const SAISONS: Record<string, { titre: string; texte: string; photo?: 'noel' }> = {
  noel: {
    titre: L('Une TV pour Noël, au meilleur prix du jour', 'Een tv voor Kerstmis, aan de beste prijs van vandaag'),
    texte: L('Trois repères du relevé de ce jour. Avant de commander, vérifiez la date de livraison annoncée sur la page du marchand.', 'Drie houvasten uit de prijzen van vandaag. Kijk voor u bestelt naar de leverdatum op de pagina van de winkel.'),
    photo: 'noel',
  },
  'black-friday': {
    titre: L('Black Friday : comparez avant d’acheter', 'Black Friday: vergelijk voor u koopt'),
    texte: L('Le même téléviseur n’a pas toujours le même prix chez Coolblue et chez Vanden Borre. Trois repères du relevé de ce jour.', 'Dezelfde tv kost niet altijd hetzelfde bij Coolblue en Vanden Borre. Drie houvasten uit de prijzen van vandaag.'),
  },
  'soldes-hiver': {
    titre: L('Soldes d’hiver : la TV au meilleur prix du jour', 'Winterkoopjes: de tv aan de beste prijs van vandaag'),
    texte: L('Trois repères du relevé de ce jour, pour comparer la même référence d’une enseigne à l’autre.', 'Drie houvasten uit de prijzen van vandaag, om dezelfde referentie in beide winkels te vergelijken.'),
  },
  'soldes-ete': {
    titre: L('Soldes d’été : la TV au meilleur prix du jour', 'Zomerkoopjes: de tv aan de beste prijs van vandaag'),
    texte: L('Trois repères du relevé de ce jour, pour comparer la même référence d’une enseigne à l’autre.', 'Drie houvasten uit de prijzen van vandaag, om dezelfde referentie in beide winkels te vergelijken.'),
  },
  'fete-peres': {
    titre: L('Fête des pères : une TV au meilleur prix du jour', 'Vaderdag: een tv aan de beste prijs van vandaag'),
    texte: L('Trois repères du relevé de ce jour.', 'Drie houvasten uit de prijzen van vandaag.'),
  },
}

function Saison({ f, c }: { f: FichesSite; c: SiteC }) {
  const s = saison()
  if (!s) return null
  const p55 = moinsChere(f, (p) => nb(p, 'taille_po') === 55)
  const duel = duelEnseignes(f)
  const gros = [...duel].sort((a, b) => Math.abs(b.cb - b.vb) - Math.abs(a.cb - a.vb))[0]
  const sous1000 = produitsA(f).filter((x) => (prixJour(x.p) ?? Infinity) < 1000).length
  const tuiles = [
    p55 ? { href: p55.x.href, haut: L('La moins chère en 55 pouces', 'De goedkoopste in 55 inch'), nom: p55.x.nom, bas: `${euros(p55.prix)} ${L('chez', 'bij')} ${p55.marchand}`, achat: { url: p55.url, marchand: p55.marchand } } : null,
    gros ? { href: gros.x.href, haut: L('Le plus gros écart entre enseignes', 'Het grootste prijsverschil tussen winkels'), nom: gros.x.nom, bas: `${euros(Math.round(Math.abs(gros.cb - gros.vb)))} ${L('de moins chez', 'goedkoper bij')} ${gros.cb < gros.vb ? 'Coolblue' : 'Vanden Borre'}`, achat: gros.cb < gros.vb ? { url: gros.cbUrl, marchand: 'Coolblue' } : { url: gros.vbUrl, marchand: 'Vanden Borre' } } : null,
    sous1000 ? { href: `/${c.classement.slug}#budget=b1`, haut: L('Sous 1 000 €', 'Onder € 1.000'), nom: L(`${sous1000} TV à moins de 1 000 €`, `${sous1000} tv’s onder € 1.000`), bas: L('Rangées par prix du jour', 'Gerangschikt op prijs van vandaag'), achat: null } : null,
  ].filter((x) => x !== null)
  return (
    <section className="tvh-saison" aria-labelledby="tvh-saison-t">
      <div className="wrap tvh-saison-in">
        <Photo p={photoSaison(s)} className="tvh-saison-ph" sizes="(min-width: 900px) 30vw, 100vw" />
        <div>
          <h2 id="tvh-saison-t">{s.titre}</h2>
          <p>{s.texte}</p>
          <ul className="tvh-saison-l">
            {tuiles.map((x) => (
              <li key={x.haut}>
                <span>{x.haut}</span>
                <Link href={x.href}>{x.nom}</Link>
                <b>{x.bas}</b>
                {x.achat ? <Achat url={x.achat.url} marchand={x.achat.marchand} /> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function accueilTv(c: SiteC, f: FichesSite, blocs: BlocsAccueil) {
  const vendues = [...new Set(f.catalogue.map((p) => nb(p, 'taille_po')).filter((t): t is number => t !== null))]
  const jour = Object.values(f.heures ?? {}).filter(Boolean).sort().pop()
  const photos = [photoTv('salon'), ...(saison() ? [photoSaison(saison()!)] : []), photoTv('film'), photoTv('match'), photoTv('petit-salon'), photoTv('famille'), photoTv('mur'), photoTv('telecommande'), photoTv('meuble-tv')].concat(blocs.alertes ? [photoTv('canape')] : [])
  return (
    <>
      <section className="tvh-tete">
        <div className="wrap tvh-tete-in">
          <div className="tvh-tete-txt">
            <h1>{c.accueil.titre}</h1>
            <p className="tvh-chapo">{c.accueil.texte}</p>
            <p className="tvh-actions">
              <Link className="tvh-btn" href={`/${c.classement.slug}`}>{L('Voir les meilleures TV', 'Bekijk de beste tv’s')}</Link>
              <Link className="tvh-btn tvh-btn-2" href={`/${c.guide.slug}`}>{L('Bien choisir sa TV', 'Goed uw tv kiezen')}</Link>
            </p>
          </div>
          <div className="tvh-tete-vis">
            <Photo p={photoTv('salon')} className="tvh-tete-ph" priority sizes="(min-width: 900px) 50vw, 100vw" />
            <Zap pose="clin" className="pop tvh-zap" />
          </div>
        </div>
      </section>
      <Saison f={f} c={c} />
      <section className="tvh-outils">
        <div className="wrap tvh-outils-in">
          <div className="tvh-trouvez">{blocs.trouvez}</div>
          <Recul
            vendues={vendues}
            liste={`/${c.classement.slug}`}
            filtres={Object.fromEntries(vendues.map((t) => [t, cleTaille(t)]))}
            comptes={Object.fromEntries(vendues.map((t) => [t, f.catalogue.filter((p) => nb(p, 'taille_po') === t).length]))}
            liens={Object.fromEntries(Object.entries(liensTailles(c)).filter(([, h]) => blocs.hubs.has(h)))}
            textes={{
              titre: L('Quelle taille pour votre distance ?', 'Welk formaat voor uw afstand?'),
              distance: L('Distance canapé – écran', 'Afstand zetel – scherm'),
              resultat: L('Taille conseillée', 'Aanbevolen formaat'),
              pouces: inch,
              vendues: L('Tailles vendues en Belgique dans cette fourchette :', 'Formaten te koop in België binnen deze marge:'),
              phrase: L('Plus vous êtes près, plus l’écran doit rester petit pour voir toute l’image sans tourner la tête.', 'Hoe dichter u zit, hoe kleiner het scherm moet zijn om het hele beeld te zien zonder uw hoofd te draaien.'),
              voir: L('Voir les {n} TV de ces tailles', 'Bekijk de {n} tv’s in deze formaten'),
              aucune: L('Aucune taille vendue dans cette fourchette : voici les plus proches.', 'Geen formaat te koop binnen deze marge: dit zijn de dichtstbijzijnde.'),
            }}
          />
        </div>
      </section>
      <section className="tvh-top" aria-labelledby="tvh-top-t">
        <div className="wrap">
          <div className="tvh-entete">
            <h2 id="tvh-top-t">{L('Les meilleures TV du moment, en 55 et 65 pouces', 'De beste tv’s van het moment, in 55 en 65 inch')}</h2>
            <Link href={`/${c.classement.slug}`}>{L(`Les ${produitsA(f).length} TV comparées`, `De ${produitsA(f).length} vergeleken tv’s`)}</Link>
          </div>
          <p className="tvh-doux">{L(`La moins chère de chaque technologie, au prix du jour${jour ? ` (relevé du ${jourFr(jour)})` : ''}. Faites glisser pour voir la suite.`, `De goedkoopste van elke technologie, aan de prijs van vandaag${jour ? ` (prijzen van ${jourFr(jour)})` : ''}. Schuif om meer te zien.`)}</p>
          {blocs.carrousel}
        </div>
      </section>
      <Scenes f={f} />
      <Piliers c={c} f={f} hubs={blocs.hubs} />
      <Duel f={f} alertes={blocs.alertes} />
      <Guides c={c} />
      {blocs.alertes ? <Alerte c={c} /> : null}
      <p className="wrap tvh-credits">{L(`Photos d’ambiance : ${[...new Set(photos.map((p) => p.auteur))].join(', ')} (Unsplash). Ce ne sont pas des clients.`, `Sfeerfoto’s: ${[...new Set(photos.map((p) => p.auteur))].join(', ')} (Unsplash). Dit zijn geen klanten.`)}</p>
    </>
  )
}
