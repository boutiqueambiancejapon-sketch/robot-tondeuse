/**
 * Profil gabarit C de Quelle TV choisir (lib/gc/profil.ts) : filtres taille, technologie, marque et budget ; chiffres des
 * cartes ; calculateur de recul sur l'accueil ; mascotte Zap. Pas de note au lancement (bareme.ts) : les listes se
 * rangent par prix du jour. Rien d'inventé : une valeur non publiée est dite non publiée.
 */
import type { ProfilC } from '@/lib/gc/profil'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite, ProduitCatalogue } from '../types'
import { Zap, ZapDessin } from '@/components/tv-be/Zap'
import { Recul } from '@/components/tv-be/Recul'
import { Langue } from '@/components/tv-be/Langue'
import { langueActive } from '@/lib/i18n/langue'
import { euros } from '@/lib/ga/format'
import { produitsA, type ProduitA } from '@/lib/ga/donnees'
import Link from 'next/link'
import { fourchettePour, mesuresEcran } from './recul'
import { trierEnseignes } from '@/lib/ordre-marchands'

const nl = langueActive() === 'nl'
/** Texte dans la langue de la construction (français, néerlandais de Belgique). */
const L = (fr: string, nlTxt: string) => (nl ? nlTxt : fr)
const inch = nl ? 'inch' : 'pouces'
const nb = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)
const tx = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : null)
const prixJour = (p: ProduitCatalogue) => (p.offres ?? []).reduce<number | null>((m, o) => (o.prix > 0 && (m === null || o.prix < m) ? o.prix : m), null)

const TAILLES: [string, string][] = nl
  ? [['t1', 'Tot 48 inch'], ['t2', '50 tot 55 inch'], ['t3', '65 inch'], ['t4', '75 tot 77 inch'], ['t5', '83 inch en meer']]
  : [['t1', 'Jusqu’à 48 pouces'], ['t2', '50 à 55 pouces'], ['t3', '65 pouces'], ['t4', '75 à 77 pouces'], ['t5', '83 pouces et plus']]
const tailleCle = (p: ProduitCatalogue) => {
  const t = nb(p, 'taille_po')
  return t === null ? '' : t <= 48 ? 't1' : t <= 55 ? 't2' : t <= 65 ? 't3' : t <= 77 ? 't4' : 't5'
}
const TECHNOS: [string, string][] = [['oled', L('OLED et QD-OLED', 'OLED en QD-OLED')], ['mini-led', 'Mini-LED'], ['qled', 'QLED'], ['led', 'LED']]
const technoCle = (p: ProduitCatalogue) => (p.caracteristiques.techno === 'qd-oled' ? 'oled' : String(p.caracteristiques.techno ?? ''))
const BUDGETS: [string, string][] = nl
  ? [['b1', 'Minder dan € 1.000'], ['b2', '€ 1.000 tot 1.500'], ['b3', '€ 1.500 tot 2.500'], ['b4', 'Meer dan € 2.500']]
  : [['b1', 'Moins de 1 000 €'], ['b2', '1 000 à 1 500 €'], ['b3', '1 500 à 2 500 €'], ['b4', 'Plus de 2 500 €']]
const budget = (v: number | null) => (v === null ? '' : v < 1000 ? 'b1' : v < 1500 ? 'b2' : v < 2500 ? 'b3' : 'b4')

const specs = (p: ProduitCatalogue) => [nb(p, 'taille_po') !== null ? `${nb(p, 'taille_po')} ${nl ? 'inch' : 'pouces'}` : null, tx(p, 'techno_txt'), tx(p, 'definition')].filter(Boolean).join(' · ')


/** Distance du canapé (m) pour laquelle une taille remplit 30° (loin) à 40° (près) du champ de vision (recul.ts). */
const distances = (po: number): [number, number] => {
  const l = mesuresEcran(po).largeur / 100
  const d = (a: number) => Math.round((l / (2 * Math.tan((a / 2) * Math.PI / 180))) * 10) / 10
  return [d(40), d(30)]
}
const m = (x: number) => x.toLocaleString(nl ? 'nl-BE' : 'fr-BE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const memeTaille = (a: ProduitCatalogue, b: ProduitCatalogue) => nb(a, 'taille_po') === nb(b, 'taille_po')
/** Écart entre les deux enseignes du jour pour ce modèle (même référence, même taille, même année). */
const ecartEnseignes = (p: ProduitCatalogue) => {
  const o = trierEnseignes([...(p.offres ?? [])].filter((x) => x.prix > 0))
  return o.length >= 2 ? { bas: o[0]!, haut: o[o.length - 1]!, diff: Math.round((o[o.length - 1]!.prix - o[0]!.prix) * 100) / 100 } : null
}
const TECHNO_PHRASE: Record<string, string> = nl
  ? {
      oled: 'OLED-scherm: elk beeldpunt gaat apart uit, voor diep zwart',
      'qd-oled': 'QD-OLED-scherm: het diepe zwart van OLED met krachtigere kleuren',
      'mini-led': 'Mini-LED-verlichting: veel licht voor een zonnige kamer',
      qled: 'QLED-scherm: levendige kleuren en een goede helderheid',
    }
  : {
      oled: 'Écran OLED : chaque point de l’image s’éteint seul, pour des noirs profonds',
      'qd-oled': 'Écran QD-OLED : noirs profonds de l’OLED et couleurs renforcées',
      'mini-led': 'Rétroéclairage Mini-LED : forte luminosité pour une pièce claire',
      qled: 'Écran QLED : couleurs vives et bonne luminosité',
    }

/** Tailles vendues (pouces) et page qui les liste, pour le calculateur. */
const liensTailles = (c: SiteC) => Object.fromEntries(c.usages.filter((u) => /^\/?tv-\d+-(pouces|inch)$/.test(u.slug)).map((u) => [Number(/\d+/.exec(u.slug)![0]), `/${u.slug}`]))

/** « 13/12 » d'une date ISO (lib/gc/v2 en fait autant, mais l'importer ici crée une boucle au chargement des niches). */
const jourFr = (iso: string) => iso.slice(0, 10).split('-').reverse().slice(0, 2).join('/')

/** La moins chère au prix du jour parmi les TV comparées qui passent le filtre, avec son marchand (ordre de trierEnseignes). */
const moinsChere = (f: FichesSite, ok: (p: ProduitCatalogue) => boolean) => {
  const x = produitsA(f).filter((y) => ok(y.p) && prixJour(y.p) !== null).sort((a, b) => prixJour(a.p)! - prixJour(b.p)!)[0]
  if (!x) return null
  const o = trierEnseignes([...(x.p.offres ?? [])].filter((y) => y.prix > 0))[0]!
  return { x, prix: o.prix, marchand: o.marchand }
}

/**
 * Accueil, après la grille (lot 4, 13/12/2026) : quatre soirées types (une pose de Zap chacune) qui mènent aux hubs,
 * puis le duel Coolblue / Vanden Borre calculé sur le relevé du jour. Tous les chiffres viennent des offres.
 */
const accueilSuite = (_c: SiteC, f: FichesSite) => {
  const [min2, max2] = fourchettePour(2).map((x) => Math.round(x))
  const scenes = [
    {
      pose: 'clin',
      titre: L('Le film du samedi, lumières éteintes', 'Zaterdagavond een film, met het licht uit'),
      texte: L('Dans le noir, un écran OLED éteint chaque point de l’image un par un : les noirs restent noirs, même pendant le générique.', 'In het donker zet een OLED-scherm elk beeldpunt apart uit: zwart blijft echt zwart, ook tijdens de aftiteling.'),
      offre: moinsChere(f, (p) => technoCle(p) === 'oled' && nb(p, 'taille_po') === 55),
      taille: 55,
      lien: [L('/tv-oled', '/oled-tv'), L('Voir les TV OLED', 'Bekijk de OLED-tv’s')],
    },
    {
      pose: 'sourit',
      titre: L('Le match du dimanche, en plein après-midi', 'De match op zondagnamiddag, met de zon binnen'),
      texte: L('Le soleil arrive sur l’écran et la pelouse devient grise. Un Mini-LED envoie bien plus de lumière : l’image résiste aux grandes fenêtres.', 'De zon valt op het scherm en het veld wordt grijs. Een Mini-LED-tv geeft veel meer licht, zodat het beeld het haalt tegen grote ramen.'),
      offre: moinsChere(f, (p) => technoCle(p) === 'mini-led' && nb(p, 'taille_po') === 65),
      taille: 65,
      lien: [L('/tv-mini-led', '/mini-led-tv'), L('Voir les TV Mini-LED', 'Bekijk de Mini-LED-tv’s')],
    },
    {
      pose: 'metre',
      titre: L('Un petit salon, le canapé à 2\u00a0mètres', 'Een kleine living, de zetel op 2\u00a0meter'),
      texte: L(`À 2 m, un écran de ${min2} à ${max2} pouces remplit bien le regard. Au-delà, on tourne la tête pour suivre le ballon d’un but à l’autre.`, `Op 2 meter vult een scherm van ${min2} tot ${max2} inch mooi uw blikveld. Groter, en u draait uw hoofd om de bal van doel tot doel te volgen.`),
      offre: moinsChere(f, (p) => nb(p, 'taille_po') === 55),
      taille: 55,
      lien: [L('/tv-55-pouces', '/tv-55-inch'), L('Voir les TV 55 pouces', 'Bekijk de 55 inch-tv’s')],
    },
    {
      pose: 'loupe',
      titre: L('La TV de toute la famille, sans se ruiner', 'Eén tv voor het hele gezin, zonder de spaarpot leeg te halen'),
      texte: L('Dessins animés le matin, journal le soir, console le week-end : un QLED garde des couleurs vives et supporte les longues journées allumé.', 'Tekenfilms ’s ochtends, het nieuws ’s avonds, de console in het weekend: een QLED-tv houdt de kleuren fel en kan lange dagen aan blijven.'),
      offre: moinsChere(f, (p) => technoCle(p) === 'qled' && nb(p, 'taille_po') === 65),
      taille: 65,
      lien: [L('/tv-qled', '/qled-tv'), L('Voir les TV QLED', 'Bekijk de QLED-tv’s')],
    },
  ]
  // Duel des enseignes : TV vendues des deux côtés, prix du même jour.
  const duel = produitsA(f).flatMap((x) => {
    const cb = (x.p.offres ?? []).find((o) => o.marchand === 'Coolblue' && o.prix > 0)
    const vb = (x.p.offres ?? []).find((o) => o.marchand === 'Vanden Borre' && o.prix > 0)
    return cb && vb ? [{ x, cb: cb.prix, vb: vb.prix, date: cb.date ?? vb.date }] : []
  })
  const cbMoins = duel.filter((d) => d.cb < d.vb).length
  const vbMoins = duel.filter((d) => d.vb < d.cb).length
  const egal = duel.length - cbMoins - vbMoins
  const gros = [...duel].sort((a, b) => Math.abs(b.cb - b.vb) - Math.abs(a.cb - a.vb))[0]
  const ecart = gros ? Math.round(Math.abs(gros.cb - gros.vb)) : 0
  const moinsCherGros = gros ? (gros.cb < gros.vb ? 'Coolblue' : 'Vanden Borre') : ''
  return (
    <>
      <section className="tv-scenes">
        <div className="wrap">
          <h2>{L('Quatre soirées, quatre téléviseurs', 'Vier avonden, vier tv’s')}</h2>
          <p className="doux">{L('Le bon écran dépend d’abord de votre pièce et de ce que vous y regardez. Trouvez la soirée qui ressemble à la vôtre.', 'Het juiste scherm hangt eerst af van uw kamer en van wat u kijkt. Kies de avond die het meest op de uwe lijkt.')}</p>
          <ul className="tv-scenes-l">
            {scenes.map((s) => (
              <li key={s.pose}>
                <Zap pose={s.pose} />
                <h3>{s.titre}</h3>
                <p>{s.texte}</p>
                {s.offre ? (
                  <p className="tv-scene-prix">
                    {L(`La moins chère en ${s.taille} pouces aujourd’hui :`, `Vandaag de goedkoopste in ${s.taille} inch:`)}{' '}
                    <Link href={s.offre.x.href}>{s.offre.x.nom}</Link>, <b>{euros(s.offre.prix)}</b> {L(`chez ${s.offre.marchand}`, `bij ${s.offre.marchand}`)}
                  </p>
                ) : null}
                <Link className="tv-scene-lien" href={s.lien[0]!}>{s.lien[1]}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {duel.length && gros ? (
        <section className="tv-duel">
          <div className="wrap">
            <h2>{L('Coolblue ou Vanden Borre : qui est le moins cher ?', 'Coolblue of Vanden Borre: wie is het goedkoopst?')}</h2>
            <p>{L(`Sur les ${duel.length} TV vendues dans les deux enseignes, relevé du ${gros.date ? jourFr(gros.date) : ''} :`, `Van de ${duel.length} tv’s die bij beide winkels te koop zijn, prijzen van ${gros.date ? jourFr(gros.date) : ''}:`)}</p>
            <ul className="tv-duel-l">
              <li><b>{cbMoins}</b><span>{L('moins chères chez Coolblue', 'goedkoper bij Coolblue')}</span></li>
              <li><b>{vbMoins}</b><span>{L('moins chères chez Vanden Borre', 'goedkoper bij Vanden Borre')}</span></li>
              <li><b>{egal}</b><span>{L('au même prix', 'aan dezelfde prijs')}</span></li>
            </ul>
            <div className="tv-bulle">
              <Zap pose="loupe" />
              <p>
                {L(`Le plus gros écart du jour : ${euros(ecart)} sur la `, `Het grootste verschil vandaag: ${euros(ecart)} op de `)}
                <Link href={gros.x.href}>{gros.x.nom}</Link>
                {L(`, moins chère chez ${moinsCherGros}. Sur chaque fiche, les deux prix sont côte à côte, et une alerte vous prévient d’une baisse.`, `, goedkoper bij ${moinsCherGros}. Op elke fiche staan beide prijzen naast elkaar, en een prijsalarm verwittigt u als de prijs zakt.`)}
              </p>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

export const profil: ProfilC = {
  budgets: BUDGETS,
  budget,
  filtres: [
    { nom: 'taille', titre: L('Taille', 'Formaat'), items: TAILLES, test: (_f, p, v) => tailleCle(p) === v, panneau: true },
    { nom: 'techno', titre: L('Technologie d’écran', 'Schermtechnologie'), items: TECHNOS, test: (_f, p, v) => technoCle(p) === v, panneau: true },
  ],
  attrs: (p) => ({ taille: tailleCle(p), techno: technoCle(p) }),
  attrsFin: (p) => ({ pouces: nb(p, 'taille_po') === null ? '' : String(nb(p, 'taille_po')) }),
  tris: [['prixv:asc', L('Prix croissant', 'Goedkoopst eerst')], ['prixv:desc', L('Prix décroissant', 'Duurst eerst')], ['pouces:desc', L('Plus grand écran', 'Grootste scherm')]],
  panneau: ({ a, n, budget: b }) => [
    { titre: L('Taille', 'Formaat'), liens: TAILLES.map(([k, l]) => ({ href: a(`taille=${k}`), label: l, n: n((p) => tailleCle(p) === k) })) },
    { titre: L('Technologie', 'Technologie'), liens: TECHNOS.map(([k, l]) => ({ href: a(`techno=${k}`), label: l, n: n((p) => technoCle(p) === k) })) },
    b,
  ],
  finDescFiche: L('taille selon la distance du canapé', 'formaat volgens de kijkafstand'),
  descFiche: ({ nom }) => (nl ? `${nom}: prijs van vandaag bij Coolblue en Vanden Borre naast elkaar, schermafmetingen in cm en aanbevolen afstand tot de zetel.` : `${nom} : prix du jour chez Coolblue et Vanden Borre côte à côte, dimensions de l’écran en cm et distance conseillée du canapé.`).slice(0, 160),
  criteresMarque: L('taille, technologie d’écran et prix belges du jour', 'formaat, schermtechnologie en Belgische prijs van vandaag'),
  mentionLiens: L('Liens partenaires : le site touche une commission si vous achetez, sans changer votre prix.', 'Partnerlinks: de site krijgt een commissie als u koopt, uw prijs verandert niet.'),
  majPrix: L('Prix du jour chez Coolblue et Vanden Borre, avec la date du relevé. Amazon.be\u00a0: prix sur leur site. Liens partenaires.', 'Prijs van vandaag bij Coolblue en Vanden Borre, met de datum van de controle. Amazon.be: prijs op hun site. Partnerlinks.'),
  aideListe: L('Filtrez par taille, technologie et budget. Les prix sont comparés à référence, taille et année identiques.', 'Filter op formaat, technologie en budget. De prijzen gelden voor dezelfde referentie, hetzelfde formaat en hetzelfde jaar.'),
  titreUsages: L('Par taille et par technologie', 'Per formaat en per technologie'),
  specs,
  court: specs,
  repere: (p) => {
    const t = nb(p, 'taille_po')
    if (t === null) return null
    const [pres, loin] = distances(t)
    return { txt: nl ? `Zetel op ${m(pres)} – ${m(loin)} m` : `Canapé à ${m(pres)} – ${m(loin)} m`, r: null }
  },
  comparateur: false,
  // FAQ propre aux TV (remplace luminosité ISO et « 4K ou 1080p » du vidéoprojecteur) : définitions comptées dans le flux.
  faqListe: (_f, items, _un, des) => {
    if (items.length < 2) return []
    const def = (d: string) => items.filter((x) => tx(x.p, 'definition') === d).length
    const k8 = def('8K')
    const k4 = def('4K')
    const autres = items.length - k4 - k8
    const oled = items.filter((x) => technoCle(x.p) === 'oled').length
    const out = [
      nl
        ? { q: `Zijn de ${des} 4K?`, r: k4 + k8 === items.length ? `Ja: ${k4 === items.length ? `alle ${items.length} modellen in deze lijst tonen een 4K-beeld (3.840 pixels breed)` : `${k4} modellen in 4K en ${k8} in 8K`}.` : `${k4 + k8} van de ${items.length} modellen in deze lijst zijn 4K of 8K; ${autres} ${autres === 1 ? 'toont' : 'tonen'} Full HD of HD.` }
        : { q: `Les ${des} sont-elles en 4K ?`, r: k4 + k8 === items.length ? `Oui : ${k4 === items.length ? `les ${items.length} modèles de cette liste affichent une image 4K (3 840 pixels de large)` : `${k4} modèles en 4K et ${k8} en 8K`}.` : `${k4 + k8} modèles sur ${items.length} sont en 4K ou en 8K ; ${autres} ${autres === 1 ? 'reste' : 'restent'} en Full HD ou en HD.` },
    ]
    if (oled > 0 && oled < items.length)
      out.push(nl ? { q: `Hoeveel OLED-modellen zijn er bij de ${des}?`, r: `${oled} van de ${items.length}. De andere zijn lcd-schermen (QLED, Mini-LED of led), vaak helderder en goedkoper bij hetzelfde formaat.` } : { q: `Combien de modèles OLED parmi les ${des} ?`, r: `${oled} sur ${items.length}. Les autres sont des écrans LCD (QLED, Mini-LED ou LED), souvent plus lumineux et moins chers à taille égale.` })
    return out
  },
  points: (f, x) => {
    const forts: string[] = []
    const defauts: string[] = []
    const t = String(x.p.caracteristiques.techno ?? '')
    if (TECHNO_PHRASE[t]) forts.push(TECHNO_PHRASE[t])
    const prix = prixJour(x.p)
    const pairs = produitsA(f).filter((y) => memeTaille(y.p, x.p) && prixJour(y.p) !== null).sort((a, b) => prixJour(a.p)! - prixJour(b.p)!)
    const r = pairs.findIndex((y) => y.p.id === x.p.id)
    const po = nb(x.p, 'taille_po')
    if (prix !== null && pairs.length >= 3 && r === 0) forts.push(nl ? `${euros(prix)}: de goedkoopste van de ${pairs.length} tv’s van ${po} inch op de site` : `${euros(prix)} : la moins chère des ${pairs.length} TV ${po} pouces du site`)
    if (prix !== null && pairs.length >= 3 && r === pairs.length - 1) defauts.push(nl ? `${euros(prix)}: de duurste van de ${pairs.length} tv’s van ${po} inch op de site` : `${euros(prix)} : la plus chère des ${pairs.length} TV ${po} pouces du site`)
    const e = ecartEnseignes(x.p)
    if (e && e.diff >= 50) forts.push(nl ? `${euros(e.diff)} goedkoper bij ${e.bas.marchand} dan bij ${e.haut.marchand} volgens de prijs van vandaag` : `${euros(e.diff)} de moins chez ${e.bas.marchand} que chez ${e.haut.marchand} au relevé du jour`)
    if (t === 'led') defauts.push(L('Écran LED classique : noirs moins profonds qu’un OLED ou un Mini-LED', 'Gewoon ledscherm: minder diep zwart dan OLED of Mini-LED'))
    defauts.push(L('Luminosité, fréquence et prises HDMI 2.1 pas encore relevées sur la fiche officielle : à vérifier pour le jeu', 'Helderheid, verversingssnelheid en HDMI 2.1-poorten nog niet opgezocht op de officiële fiche: controleer dat als u gamet'))
    return { forts, defauts }
  },
  achat: (_f, x) => {
    const e = ecartEnseignes(x.p)
    const prix = prixJour(x.p)
    const intro = nl
      ? prix === null ? `Voor de ${x.nom} is vandaag in België geen prijs gevonden.` : `De ${x.nom} kost ${euros(prix)} aan de beste prijs van vandaag${e ? `, bij ${e.bas.marchand}` : ''}.`
      : prix === null ? `La TV ${x.nom} n’a pas de prix relevé aujourd’hui en Belgique.` : `La TV ${x.nom} coûte ${euros(prix)} au meilleur prix du jour${e ? `, chez ${e.bas.marchand}` : ''}.`
    return { intro, comparaison: e && e.diff > 0 ? (nl ? `Bij ${e.haut.marchand} kost dezelfde referentie ${euros(e.haut.prix)}.` : `Chez ${e.haut.marchand}, la même référence coûte ${euros(e.haut.prix)}.`) : null }
  },
  pastilles: (x) => [nb(x.p, 'taille_po') !== null ? `${nb(x.p, 'taille_po')} ${inch}` : null, tx(x.p, 'techno_txt'), tx(x.p, 'definition')].filter((v): v is string => Boolean(v)),
  chiffresFiche: (_f, x) => {
    const prix = prixJour(x.p)
    const po = nb(x.p, 'taille_po')
    return [prix !== null ? { label: L('Meilleur prix du jour', 'Beste prijs van vandaag'), valeur: euros(prix) } : null, po !== null ? { label: L('Diagonale', 'Diagonaal'), valeur: `${m(mesuresEcran(po).diagonale)} cm` } : null].filter((v): v is { label: string; valeur: string } => v !== null)
  },
  texteFiche: (_f, x) => {
    const po = nb(x.p, 'taille_po')
    const e = ecartEnseignes(x.p)
    const questions: { h2: string; p: string }[] = []
    const faq: { q: string; r: string }[] = []
    if (po !== null) {
      const me = mesuresEcran(po)
      const [pres, loin] = distances(po)
      questions.push(nl
        ? { h2: `Hoe groot is het scherm van de ${x.nom}?`, p: `De diagonaal van ${po} inch is ${m(me.diagonale)} cm. Het beeld is ${m(me.largeur)} cm breed en ${m(me.hauteur)} cm hoog, zonder rand of voet: de exacte afmetingen van het toestel staan op de productpagina van de winkel.` }
        : { h2: `Quelles sont les dimensions de l’écran de la TV ${x.nom} ?`, p: `Sa diagonale de ${po} pouces fait ${m(me.diagonale)} cm. L’image mesure ${m(me.largeur)} cm de large sur ${m(me.hauteur)} cm de haut, sans le cadre ni le pied : la taille exacte de l’appareil se lit sur la fiche du marchand.` })
      faq.push(nl
        ? { q: `Op welke afstand kijkt u naar een tv van ${po} inch?`, r: `Tussen ${m(pres)} en ${m(loin)} m van de zetel: dichterbij past het beeld niet meer in uw blikveld, verder weg lijkt het klein.` }
        : { q: `À quelle distance regarder une TV ${po} pouces ?`, r: `Entre ${m(pres)} et ${m(loin)} m du canapé : plus près, l’image déborde du regard ; plus loin, elle paraît petite.` })
    }
    if (e) {
      if (nl) questions.push({ h2: `Waar koopt u de ${x.nom} het goedkoopst in België?`, p: e.diff > 0 ? `Vandaag kost hij ${euros(e.bas.prix)} bij ${e.bas.marchand} en ${euros(e.haut.prix)} bij ${e.haut.marchand}: ${euros(e.diff)} verschil voor dezelfde referentie. De knop Amazon.be toont hun prijs van het moment.` : `Vandaag kost hij ${euros(e.bas.prix)} bij ${e.bas.marchand} en evenveel bij ${e.haut.marchand}. De knop Amazon.be toont hun prijs van het moment.` })
      else questions.push({ h2: `Où acheter la TV ${x.nom} au meilleur prix en Belgique ?`, p: e.diff > 0 ? `Au relevé du jour, elle coûte ${euros(e.bas.prix)} chez ${e.bas.marchand} et ${euros(e.haut.prix)} chez ${e.haut.marchand}, soit ${euros(e.diff)} d’écart pour la même référence. Le bouton Amazon.be mène à leur prix du moment.` : `Au relevé du jour, elle coûte ${euros(e.bas.prix)} chez ${e.bas.marchand} comme chez ${e.haut.marchand}. Le bouton Amazon.be mène à leur prix du moment.` })
    }
    return {
      pour: po !== null ? (nl ? `uw zetel tussen ${m(distances(po)[0])} en ${m(distances(po)[1])} m van het scherm staat` : `votre canapé est entre ${m(distances(po)[0])} et ${m(distances(po)[1])} m de l’écran`) : null,
      contre: null,
      inconnu: L('Luminosité, fréquence d’image et prises HDMI 2.1 ne sont pas encore relevées : vérifiez la fiche du fabricant si vous jouez sur console.', 'Helderheid, verversingssnelheid en HDMI 2.1-poorten zijn nog niet opgezocht: kijk op de fiche van de fabrikant als u op een console speelt.'),
      questions,
      faq,
    }
  },
  outilFiche: (_f, x) => {
    const po = nb(x.p, 'taille_po')
    if (po === null) return null
    const [pres, loin] = distances(po)
    if (nl) return { h2: `Op welke afstand van de zetel zet u de ${x.nom}?`, contenu: <p>Tussen <b>{m(pres)} m</b> en <b>{m(loin)} m</b>. Dichterbij past het beeld niet meer in uw blikveld, verder weg lijkt het klein. De rekentool op de homepage rekent omgekeerd: het formaat voor uw afstand.</p> }
    return { h2: `À quelle distance du canapé placer la TV ${x.nom} ?`, contenu: <p>Entre <b>{m(pres)} m</b> et <b>{m(loin)} m</b>. Plus près, l’image déborde du regard ; plus loin, elle paraît petite. Le calculateur de l’accueil fait le calcul inverse : la taille pour votre distance.</p> }
  },
  alternative: {
    titreMoins: L('Moins chères, même taille', 'Goedkoper, zelfde formaat'),
    titre: L('Même taille, autre technologie', 'Zelfde formaat, andere technologie'),
    vide: L('Aucune autre technologie dans cette taille dans la sélection.', 'Geen andere technologie in dit formaat in de selectie.'),
    meme: memeTaille,
    liste: (_f, x: ProduitA, autres: ProduitA[]) => autres.filter((y) => String(y.p.caracteristiques.techno) !== String(x.p.caracteristiques.techno)).sort((a, b) => prixJour(a.p)! - prixJour(b.p)!).slice(0, 3),
    motif: (y: ProduitA) => [tx(y.p, 'techno_txt'), prixJour(y.p) !== null ? euros(prixJour(y.p)!) : null].filter(Boolean).join(' · '),
  },
  ecart: (_f, x, y) => (String(x.p.caracteristiques.techno) !== String(y.p.caracteristiques.techno) && TECHNO_PHRASE[String(x.p.caracteristiques.techno)] ? [TECHNO_PHRASE[String(x.p.caracteristiques.techno)]!] : []),
  accueil: (c: SiteC, f: FichesSite) => {
    const vendues = [...new Set(f.catalogue.map((p) => nb(p, 'taille_po')).filter((t): t is number => t !== null))]
    return (
      <section className="tv-accueil">
        <h1>{c.accueil.titre}</h1>
        <p className="tv-chapo">{c.accueil.texte}</p>
        <Recul
          vendues={vendues}
          liens={liensTailles(c)}
          textes={{
            titre: L('Quelle taille pour votre distance ?', 'Welk formaat voor uw afstand?'),
            distance: L('Distance canapé – écran', 'Afstand zetel – scherm'),
            resultat: L('Taille conseillée', 'Aanbevolen formaat'),
            pouces: inch,
            vendues: L('Tailles vendues en Belgique dans cette fourchette :', 'Formaten te koop in België binnen deze marge:'),
            phrase: L('Plus vous êtes près, plus l’écran doit rester petit pour voir toute l’image sans tourner la tête.', 'Hoe dichter u zit, hoe kleiner het scherm moet zijn om het hele beeld te zien zonder uw hoofd te draaien.'),
            voir: L('Voir les TV', 'Bekijk de tv’s'),
            aucune: L('Aucune taille vendue dans cette fourchette : voici les plus proches.', 'Geen formaat te koop binnen deze marge: dit zijn de dichtstbijzijnde.'),
          }}
        />
        <div className="tv-bulle">
          <Zap pose="clin" />
          <p>{L('Je compare les prix belges de Coolblue et Vanden Borre, et je donne le lien Amazon.be. Aucun modèle n’est mis en avant contre paiement.', 'Ik vergelijk de Belgische prijzen van Coolblue en Vanden Borre en geef de link naar Amazon.be. Geen enkel model krijgt een betere plaats tegen betaling.')}</p>
        </div>
      </section>
    )
  },
  accueilSuite,
  Mascotte: ({ pose, className }) => <Zap pose={pose === 'lunettes' ? 'clin' : pose} className={className} />,
  MascotteDessin: ({ pose, palette }) => ZapDessin({ pose, palette }),
  policesImage: {
    titre: 'Space Grotesk',
    texte: 'Inter',
    fichiers: [
      { name: 'Space Grotesk', file: 'space-grotesk-latin-700-normal.woff', weight: 700 },
      { name: 'Inter', file: 'inter-latin-500-normal.woff', weight: 500 },
      { name: 'Inter', file: 'inter-latin-700-normal.woff', weight: 700 },
    ],
  },
  // Accueil sans note : en 55 et 65 pouces, la moins chère de chaque technologie au prix du jour (8 cartes au plus).
  accueilListe: (f) => {
    const avec = produitsA(f).filter((x) => prixJour(x.p) !== null).sort((a, b) => prixJour(a.p)! - prixJour(b.p)!)
    const out: ProduitA[] = []
    for (const po of [55, 65]) for (const [k] of TECHNOS) {
      const x = avec.find((y) => nb(y.p, 'taille_po') === po && technoCle(y.p) === k)
      if (x) out.push(x)
    }
    return out
  },
  feminin: true,
  Bascule: () => <Langue />,
  trouvez: [
    { groupe: L('Taille', 'Formaat'), cartes: Object.fromEntries(TAILLES.map(([, l]) => [l, { icone: 'Tv' }])) },
    { groupe: L('Technologie', 'Technologie'), cartes: Object.fromEntries(TECHNOS.map(([, l]) => [l, { icone: 'MonitorPlay' }])) },
    { marques: true },
  ],
  sectionsMarque: (f, marque, items) => {
    const avec = items.map((x) => ({ x, prix: prixJour(x.p) })).filter((y): y is { x: ProduitA; prix: number } => y.prix !== null).sort((a, b) => a.prix - b.prix)
    if (!avec.length) return []
    const tailles = [...new Set(items.map((x) => nb(x.p, 'taille_po')).filter((t): t is number => t !== null))].sort((a, b) => a - b)
    const technos = [...new Set(items.map((x) => tx(x.p, 'techno_txt')).filter(Boolean))]
    const bas = avec[0]!
    const haut = avec[avec.length - 1]!
    return [
      {
        h2: nl ? `${items.length} tv’s van ${marque} vergeleken, van ${euros(bas.prix)} tot ${euros(haut.prix)}` : `${items.length} TV ${marque} comparées, de ${euros(bas.prix)} à ${euros(haut.prix)}`,
        p: [nl ? `Vandaag is de ${bas.x.nom} de goedkoopste (${euros(bas.prix)}) en de ${haut.x.nom} de duurste (${euros(haut.prix)}). Ze zijn allemaal zowel bij Coolblue als bij Vanden Borre te koop.` : `Au relevé du jour, la moins chère est la ${bas.x.nom} (${euros(bas.prix)}), la plus chère la ${haut.x.nom} (${euros(haut.prix)}). Toutes sont vendues à la fois chez Coolblue et chez Vanden Borre.`],
        liste: nl ? [`Formaten: ${tailles.join(', ')} inch`, `Technologieën: ${technos.join(', ')}`] : [`Tailles : ${tailles.join(', ')} pouces`, `Technologies : ${technos.join(', ')}`],
      },
    ]
  },
  poseFacette: () => 'loupe',
}

export { prixJour }
