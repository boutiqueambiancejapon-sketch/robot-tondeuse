/**
 * Titres Google (60 à 70 signes) et descriptions (150 à 160) de Quelle TV choisir, en français et en néerlandais
 * (demande du propriétaire du 13/12/2026, modèle « Meilleurs Lits pour Bébé : Guide & Comparatif pour mieux choisir »).
 * Le mot-clé d'abord, puis une question, un chiffre vrai du relevé ou une promesse ; formes qui tournent d'une page à
 * l'autre ; jamais d'inventaire (« 13 modèles de … à … »), jamais « belge », jamais d'année en dur.
 * Chaque page propose plusieurs formes : la première qui tombe dans la fourchette l'emporte (raccourcie ou complétée au
 * besoin). Garde-fous : tests/unit/tv-be-metas.test.ts (ajustement) et relevé des pages construites (~/tmp/tv-final/metas.py).
 */
import type { FichesSite, ProduitCatalogue } from '../types'
import { euros } from '@/lib/ga/format'
import { produitsA } from '@/lib/ga/donnees'
import { inch, nb, nl, prixJour, technoCle } from './outils'
import duels from './duels.json'

export { ajuste, DESCRIPTION, TITRE } from './ajuste'
import { ajuste, DESCRIPTION, TITRE } from './ajuste'

const FINS_T = nl ? [' | Welke tv kiezen'] : [' | Quelle TV choisir']
const FINS_D = nl
  ? [' Elke dag bijgewerkt.', ' Prijzen elke dag bijgewerkt.', ' Met ons advies.', ' Gratis prijsalarm.']
  : [' Mis à jour chaque jour.', ' Prix mis à jour chaque jour.', ' Avec notre conseil.', ' Alerte prix gratuite.']

/** Rang stable d'une adresse : fait tourner les formes d'une page à l'autre. */
const rang = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7)
const tourne = <T,>(l: T[], cle: string) => {
  const i = rang(cle) % l.length
  return [...l.slice(i), ...l.slice(0, i)]
}

const minPrix = (ps: ProduitCatalogue[]) => ps.map(prixJour).filter((p): p is number => p !== null).reduce<number | null>((m, p) => (m === null || p < m ? p : m), null)
const TECHNOS: Record<string, [string, string]> = { 'tv-oled': ['oled', 'OLED'], 'oled-tv': ['oled', 'OLED'], 'tv-qled': ['qled', 'QLED'], 'qled-tv': ['qled', 'QLED'], 'tv-mini-led': ['mini-led', 'Mini-LED'], 'mini-led-tv': ['mini-led', 'Mini-LED'] }
const BUDGETS: Record<string, number> = { 'tv-pas-chere': 800, 'goedkope-tv': 800, 'tv-moins-de-1000-euros': 1000, 'tv-onder-1000-euro': 1000, 'tv-moins-de-1500-euros': 1500, 'tv-onder-1500-euro': 1500 }
const MARQUES: Record<string, string> = { samsung: 'Samsung', lg: 'LG', sony: 'Sony', philips: 'Philips', hisense: 'Hisense', tcl: 'TCL' }
const TECHNO_NOM: Record<string, string> = { oled: 'OLED', 'qd-oled': 'QD-OLED', qled: 'QLED', 'mini-led': 'Mini-LED', led: 'LED' }

type Meta = { titre: string; description: string }
const fait = (t: string[], d: string[], cle: string): Meta => ({ titre: ajuste(tourne(t, cle), TITRE, FINS_T), description: ajuste(d, DESCRIPTION, FINS_D) })

/** Fiche d'un téléviseur : nom, taille, technologie, prix du jour et enseigne la moins chère. */
function fiche(p: ProduitCatalogue): Meta {
  const nom = `${p.marque} ${String(p.caracteristiques.serie ?? p.modele)}`
  const po = nb(p, 'taille_po')
  const tech = TECHNO_NOM[String(p.caracteristiques.techno)] ?? ''
  const prix = prixJour(p)
  const chez = [...(p.offres ?? [])].filter((o) => o.prix > 0).sort((a, b) => a.prix - b.prix)[0]?.marchand ?? ''
  const n = `${nom} ${po ?? ''} ${inch}`.replace(/\s+/g, ' ')
  const e = prix === null ? '' : euros(prix)
  if (nl)
    return fait(
      [
        prix !== null ? `${n}: is hij ${e} waard? [Prijs,] plus- en minpunten` : `${n}: is hij zijn prijs waard? Plus- en minpunten`,
        `${n} (${tech}): prijs van vandaag, sterktes en zwaktes`,
        `${n} kopen? Prijs van vandaag[, sterktes] en zwaktes`,
        `${n}: prijs, kijkafstand en [de] rivalen vergeleken`,
      ],
      [
        `${n} (${tech})${prix !== null ? `: ${e} bij ${chez}[ aan de beste prijs van vandaag]` : ''}. Vergelijk[ de prijzen van] Coolblue en Vanden Borre, de[ ideale] kijkafstand[ tot de zetel] en de rivalen[ in hetzelfde formaat].`,
      ],
      p.id,
    )
  return fait(
    [
      prix !== null ? `${n} : vaut-elle ses ${e} ? Prix[, forces] et défauts` : `${n} : vaut-elle son prix ? Forces et défauts`,
      `${n} (${tech}) : prix du jour, forces et limites`,
      `Faut-il acheter la ${n} ? Prix[, forces] et défauts`,
      `${n} : prix du jour, distance du canapé et rivales`,
    ],
    [
      `TV ${n} (${tech})${prix !== null ? ` : ${e} chez ${chez}[ au meilleur prix du jour]` : ''}. Comparez[ les prix de] Coolblue et Vanden Borre, la distance[ conseillée] du canapé et ses rivales[ de même taille].`,
    ],
    p.id,
  )
}

/** Titre et description d'une page servie, ou null (le moteur garde alors les siens). `chemin` : « /tv-55-pouces ». */
export function metasTv(o: { chemin: string; f: FichesSite; produit?: ProduitCatalogue }): Meta | null {
  if (o.produit) return fiche(o.produit)
  const s = o.chemin.replace(/^\//, '')
  const tous = produitsA(o.f).map((x) => x.p)
  const des = (ps: ProduitCatalogue[]) => {
    const m = minPrix(ps)
    return m === null ? '' : euros(m)
  }
  const cle = s || 'accueil'

  if (s === '')
    return nl
      ? fait(['Welke tv kiezen? Formaat, technologie en beste prijs van vandaag'], [`Welke tv kiezen[ voor uw woonkamer]? Het juiste formaat volgens de afstand tot de zetel, OLED of QLED volgens het licht, en de beste prijs van vandaag[ bij Coolblue en Vanden Borre].`], cle)
      : fait(['Quelle TV choisir ? Taille, technologie et meilleur prix du jour'], [`Quelle TV choisir[ pour votre salon] ? La bonne taille selon la distance du canapé, OLED ou QLED selon la lumière, et le meilleur prix du jour[ chez Coolblue et Vanden Borre].`], cle)
  if (s === 'meilleure-tv' || s === 'beste-tv')
    return nl
      ? fait(['Beste tv: gids & vergelijking om de juiste te kiezen'], [`Beste tv voor uw woonkamer: OLED, QLED en Mini-LED van 40 tot 100 inch, vanaf ${des(tous)}, met de prijs van vandaag bij Coolblue en Vanden Borre[ naast elkaar][, en het formaat voor uw zetel].`], cle)
      : fait(['Meilleure TV : guide & comparatif pour bien choisir la vôtre'], [`Meilleure TV pour votre salon : OLED, QLED et Mini-LED de 40 à 100 pouces, dès ${des(tous)}, avec le prix du jour chez Coolblue et Vanden Borre[ côte à côte][, et la taille selon votre canapé].`], cle)
  if (s === 'quelle-tv-choisir' || s === 'welke-tv-kopen')
    return nl
      ? fait(['Welke tv kopen? De 4 vragen die u stelt voor u koopt'], ['Welke tv kopen? Het formaat volgens de kijkafstand, de technologie volgens het licht in de kamer, uw budget en de winkel met de beste prijs van vandaag.'], cle)
      : fait(['Quelle TV choisir ? Les 4 questions à se poser avant d’acheter'], ['Quelle TV choisir ? La taille selon la distance du canapé, la technologie selon la lumière de la pièce, votre budget et l’enseigne au meilleur prix du jour.'], cle)
  if (s === 'marques-tv' || s === 'tv-merken')
    return nl
      ? fait(['Welk tv-merk kiezen? Samsung, LG, Sony en de 3 andere merken'], ['Welk tv-merk kiezen? Samsung, LG, Sony, Philips, Hisense en TCL: hun sterke punten, hun modellen en de beste prijs van vandaag bij Coolblue en Vanden Borre[ naast elkaar].'], cle)
      : fait(['Quelle marque de TV choisir ? Samsung, LG, Sony et les 3 autres'], ['Quelle marque de TV choisir ? Samsung, LG, Sony, Philips, Hisense et TCL :[ leurs points forts,] leurs modèles et le meilleur prix du jour[ chez Coolblue et Vanden Borre].'], cle)

  const t = /^tv-(\d+)-(pouces|inch)$/.exec(s)
  if (t) {
    const po = Number(t[1])
    const ps = tous.filter((p) => nb(p, 'taille_po') === po)
    const d = des(ps)
    return nl
      ? fait(
          [`Tv ${po} inch: gids & vergelijking om de juiste tv te kiezen`, `Welke tv van ${po} inch kiezen? Vanaf ${d}[ vandaag], met advies`, `Beste tv ${po} inch: welke tv past het best in uw woonkamer?`],
          [`Tv ${po} inch kiezen: schermformaat in cm, kijkafstand tot de zetel en de prijs van vandaag[ bij Coolblue en Vanden Borre], vanaf ${d}. OLED, QLED of Mini-LED?[ Ons advies.]`],
          cle,
        )
      : fait(
          [`TV ${po} pouces : guide & comparatif pour bien choisir la vôtre`, `Quelle TV ${po} pouces choisir ? Prix du jour dès ${d}`, `Meilleure TV ${po} pouces : laquelle choisir pour votre salon ?`],
          [`TV ${po} pouces : taille de l’écran en cm, distance du canapé et prix du jour[ chez Coolblue et Vanden Borre], dès ${d}. OLED, QLED ou Mini-LED[ : laquelle prendre] ?[ Notre conseil.]`],
          cle,
        )
  }
  const te = TECHNOS[s]
  if (te) {
    const [k, n] = te
    const d = des(tous.filter((p) => technoCle(p) === k))
    return nl
      ? fait(
          [`${n}-tv: gids & vergelijking om de juiste te kiezen`, `Beste ${n}-tv: welke kiezen? Vanaf ${d}[ vandaag], met ons advies`, `Welke ${n}-tv kopen? Ons advies[ en de prijzen] van vandaag`],
          [`${n}-tv kiezen: voor wie, in welke kamer en in welk formaat. De modellen van 40 tot 100 inch aan de prijs van vandaag[ bij Coolblue en Vanden Borre], vanaf ${d}[, met ons advies].`],
          cle,
        )
      : fait(
          [`TV ${n} : guide & comparatif pour bien choisir la vôtre`, `Meilleure TV ${n} : laquelle choisir ? Dès ${d}[ aujourd’hui], notre avis`, `Quelle TV ${n} acheter ? Notre conseil[ et les prix] du jour`],
          [`TV ${n} : pour qui, dans quelle pièce et en quelle taille[ la choisir]. Les modèles de 40 à 100 pouces au prix du jour chez Coolblue et Vanden Borre, dès ${d}[, et notre conseil].`],
          cle,
        )
  }
  const bu = BUDGETS[s]
  if (bu) {
    const ps = tous.filter((p) => (prixJour(p) ?? Infinity) <= bu)
    const d = des(ps)
    const plaf = euros(bu)
    if (bu === 800)
      return nl
        ? fait([`Goedkope tv: de beste keuzes onder € 800[, vanaf ${d}] vandaag`], [`Goedkope tv: de beste modellen tot € 800 aan de prijs van vandaag bij Coolblue en Vanden Borre, vanaf ${d}. Welk formaat, welke technologie[, en waar het goedkoopst]?`], cle)
        : fait([`TV pas chère : les bons choix à moins de 800 €, dès ${d} aujourd’hui`], [`TV pas chère : les meilleurs modèles jusqu’à 800 € au prix du jour[ chez Coolblue et Vanden Borre], dès ${d}. Quelle taille, quelle technologie[, et où la payer moins] ?`], cle)
    return nl
      ? fait([`Tv onder ${plaf}: welke kiezen? Ons advies[ per formaat]`, `Beste tv onder ${plaf}: gids & vergelijking[ per formaat]`], [`Tv onder ${plaf}: de modellen die vandaag ${plaf} of minder kosten bij Coolblue en Vanden Borre, vanaf ${d}. OLED of QLED, en welk formaat voor uw zetel?`], cle)
      : fait([`TV à moins de ${plaf} : laquelle choisir ? Notre conseil[ par taille]`, `Meilleure TV à moins de ${plaf} : guide & comparatif[ par taille]`], [`TV à moins de ${plaf} : les modèles à ${plaf} ou moins aujourd’hui chez Coolblue et Vanden Borre, dès ${d}. OLED ou QLED, et quelle taille pour votre canapé ?`], cle)
  }
  const ma = /^(?:tv-([a-z]+)|([a-z]+)-tv)$/.exec(s)
  const marque = ma ? MARQUES[ma[1] ?? ma[2]] : undefined
  if (marque) {
    const d = des(tous.filter((p) => p.marque === marque))
    return nl
      ? fait(
          [`${marque} tv: welk model kiezen? De gids & vergelijking`, `Beste ${marque} tv: welke kiezen? Vanaf ${d}[ vandaag]`, `${marque} tv kopen? Het juiste model voor uw[ eigen] woonkamer`],
          [`${marque} tv kiezen: de modellen naast elkaar, hun technologie, hun formaat en de beste prijs van vandaag bij Coolblue en Vanden Borre, vanaf ${d}.[ Welke past bij u?]`, `${marque} tv kiezen: de modellen, hun technologie, hun formaat en de beste prijs van vandaag bij Coolblue en Vanden Borre, vanaf ${d}.[ Welke past bij u?]`],
          cle,
        )
      : fait(
          [`TV ${marque} : quel modèle choisir ? Le guide & comparatif`, `Meilleure TV ${marque} : laquelle choisir ? Dès ${d} aujourd’hui`, `Acheter une TV ${marque} ? Le bon modèle pour votre salon`],
          [`TV ${marque} : quel modèle choisir ? Leur technologie, leur taille et le meilleur prix du jour chez Coolblue et Vanden Borre, dès ${d}.[ Laquelle vous va ?]`],
          cle,
        )
  }
  if (duels.some((x) => x.slug === s)) return null // titre et description écrits dans le MDX (scripts/tv-be/duels.py)
  return null
}
