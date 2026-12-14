/**
 * Blocs de l'accueil de Quelle TV choisir (niches/tv-be/accueil.tsx) : 4 scènes de vie avec photo, pages piliers
 * (technologies, comparatif, tailles, marques), duel Coolblue / Vanden Borre, guides, alerte prix. Chiffres du relevé du jour.
 */
import Link from 'next/link'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite, ProduitCatalogue } from '../types'
import { Photo } from '@/components/gc/Ambiance'
import { Zap } from '@/components/tv-be/Zap'
import { euros } from '@/lib/ga/format'
import { toGo } from '@/lib/go'
import { produitsA } from '@/lib/ga/donnees'
import { fourchettePour } from './recul'
import { L, duelEnseignes, jourFr, moinsChere, nb, nl, prixJour, technoCle } from './outils'
import duels from './duels.json'
import { photoTv } from './photos'

const QLED_OLED = L('/qled-ou-oled', '/oled-of-qled')

/** Bouton marchand des cartes de l'accueil (propriétaire, 14/12/2026 : aucune carte produit sans bouton) : /go/ suivi, rel sponsored. */
export function Achat({ url, marchand }: { url: string | null | undefined; marchand: string }) {
  const go = toGo(url)
  if (!go) return null
  return (
    <a className="btn btn-achat tvh-achat" rel="sponsored nofollow noopener" target="_blank" href={go}>
      {L(`Voir chez ${marchand}`, `Bekijk bij ${marchand}`)}
    </a>
  )
}

export function Scenes({ f }: { f: FichesSite }) {
  const [min2, max2] = fourchettePour(2).map((x) => Math.round(x))
  const scenes = [
    { photo: photoTv('film'), pose: 'clin', titre: L('Le film du samedi, lumières éteintes', 'Zaterdagavond een film, met het licht uit'), texte: L('Dans le noir, un écran OLED éteint chaque point de l’image un par un : les noirs restent noirs, même pendant le générique.', 'In het donker zet een OLED-scherm elk beeldpunt apart uit: zwart blijft echt zwart, ook tijdens de aftiteling.'), offre: moinsChere(f, (p) => technoCle(p) === 'oled' && nb(p, 'taille_po') === 55), taille: 55, quoi: 'OLED', lien: [L('/tv-oled', '/oled-tv'), L('Les TV OLED', 'De OLED-tv’s')] },
    { photo: photoTv('match'), pose: 'sourit', titre: L('Le match du dimanche, en plein après-midi', 'De match op zondagnamiddag, met de zon binnen'), texte: L('Le soleil arrive sur l’écran et la pelouse devient grise. Un Mini-LED envoie bien plus de lumière : l’image résiste aux grandes fenêtres.', 'De zon valt op het scherm en het veld wordt grijs. Een Mini-LED-tv geeft veel meer licht, zodat het beeld het haalt tegen grote ramen.'), offre: moinsChere(f, (p) => technoCle(p) === 'mini-led' && nb(p, 'taille_po') === 65), taille: 65, quoi: 'Mini-LED', lien: [L('/tv-mini-led', '/mini-led-tv'), L('Les TV Mini-LED', 'De Mini-LED-tv’s')] },
    { photo: photoTv('petit-salon'), pose: 'metre', titre: L('Un petit salon, le canapé à 2 mètres', 'Een kleine living, de zetel op 2 meter'), texte: L(`À 2 m, un écran de ${min2} à ${max2} pouces remplit bien le regard. Au-delà, on tourne la tête pour suivre le ballon d’un but à l’autre.`, `Op 2 meter vult een scherm van ${min2} tot ${max2} inch mooi uw blikveld. Groter, en u draait uw hoofd om de bal van doel tot doel te volgen.`), offre: moinsChere(f, (p) => nb(p, 'taille_po') === 55), taille: 55, quoi: '', lien: [L('/tv-55-pouces', '/tv-55-inch'), L('Les TV 55 pouces', 'De 55 inch-tv’s')] },
    { photo: photoTv('famille'), pose: 'loupe', titre: L('La TV de toute la famille, sans se ruiner', 'Eén tv voor het hele gezin, zonder de spaarpot leeg te halen'), texte: L('Dessins animés le matin, journal le soir, console le week-end : un QLED garde des couleurs vives et supporte les longues journées allumé.', 'Tekenfilms ’s ochtends, het nieuws ’s avonds, de console in het weekend: een QLED-tv houdt de kleuren fel en kan lange dagen aan blijven.'), offre: moinsChere(f, (p) => technoCle(p) === 'qled' && nb(p, 'taille_po') === 65), taille: 65, quoi: 'QLED', lien: [L('/tv-qled', '/qled-tv'), L('Les TV QLED', 'De QLED-tv’s')] },
  ]
  return (
    <section className="tvh-scenes" aria-labelledby="tvh-scenes-t">
      <div className="wrap">
        <h2 id="tvh-scenes-t">{L('Quatre soirées, quatre téléviseurs', 'Vier avonden, vier tv’s')}</h2>
        <p className="tvh-doux">{L('Le bon écran dépend d’abord de votre pièce et de ce que vous y regardez. Trouvez la soirée qui ressemble à la vôtre.', 'Het juiste scherm hangt eerst af van uw kamer en van wat u kijkt. Kies de avond die het meest op de uwe lijkt.')}</p>
        <ul className="tvh-scenes-l">
          {scenes.map((s) => (
            <li key={s.pose}>
              <span className="tvh-scene-vis">
                <Photo p={s.photo} sizes="(min-width: 1100px) 25vw, (min-width: 700px) 50vw, 100vw" />
                <Zap pose={s.pose} className="pop tvh-scene-zap" />
              </span>
              <h3>{s.titre}</h3>
              <p>{s.texte}</p>
              {s.offre ? (
                <div className="tvh-scene-prix">
                  <p>
                    {L(`La TV ${s.quoi ? `${s.quoi} ` : ''}${s.taille} pouces la moins chère aujourd’hui :`, `Vandaag de goedkoopste ${s.quoi ? `${s.quoi}-tv` : 'tv'} in ${s.taille} inch:`)} <Link href={s.offre.x.href}>{s.offre.x.nom}</Link>, <b>{euros(s.offre.prix)}</b> {L(`chez ${s.offre.marchand}`, `bij ${s.offre.marchand}`)}
                  </p>
                  <Achat url={s.offre.url} marchand={s.offre.marchand} />
                </div>
              ) : null}
              <Link className="tvh-lien" href={s.lien[0]!}>{s.lien[1]}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Nombre de TV comparées d'une page taille ou technologie (mêmes règles que la page). */
const compte = (f: FichesSite, ok: (p: ProduitCatalogue) => boolean) => produitsA(f).filter((x) => ok(x.p)).length

export function Piliers({ c, f, hubs }: { c: SiteC; f: FichesSite; hubs: Set<string> }) {
  const technos = [
    { href: L('/tv-oled', '/oled-tv'), nom: 'OLED', txt: L('Noirs profonds, pour le soir', 'Diep zwart, voor ’s avonds'), n: compte(f, (p) => technoCle(p) === 'oled') },
    { href: L('/tv-qled', '/qled-tv'), nom: 'QLED', txt: L('Lumineuse, souvent moins chère', 'Helder, vaak goedkoper'), n: compte(f, (p) => technoCle(p) === 'qled') },
    { href: L('/tv-mini-led', '/mini-led-tv'), nom: 'Mini-LED', txt: L('Pour une pièce claire', 'Voor een lichte kamer'), n: compte(f, (p) => technoCle(p) === 'mini-led') },
  ].filter((t) => hubs.has(t.href))
  const budgets = [
    { href: L('/tv-pas-chere', '/goedkope-tv'), nom: L('TV pas chère', 'Goedkope tv'), max: 800 },
    { href: L('/tv-moins-de-1000-euros', '/tv-onder-1000-euro'), nom: L('Moins de 1 000 €', 'Onder € 1.000'), max: 1000 },
    { href: L('/tv-moins-de-1500-euros', '/tv-onder-1500-euro'), nom: L('Moins de 1 500 €', 'Onder € 1.500'), max: 1500 },
  ]
    .map((b) => ({ ...b, n: compte(f, (p) => (prixJour(p) ?? Infinity) <= b.max) }))
    .filter((b) => hubs.has(b.href) && b.n >= 8)
  const tailles = [43, 50, 55, 65, 75, 85].map((po) => ({ po, href: `/tv-${po}-${nl ? 'inch' : 'pouces'}`, n: compte(f, (p) => nb(p, 'taille_po') === po) })).filter((t) => hubs.has(t.href))
  return (
    <section className="tvh-piliers" aria-labelledby="tvh-piliers-t">
      <div className="wrap">
        <h2 id="tvh-piliers-t">{L('Par technologie, par taille, par marque', 'Per technologie, per formaat, per merk')}</h2>
        <ul className="tvh-techno">
          {technos.map((t) => (
            <li key={t.nom}>
              <Link href={t.href}>{L(`TV ${t.nom}`, `${t.nom}-tv`)}</Link>
              <span>{t.txt}</span>
              <small>{L(`${t.n} TV comparées`, `${t.n} tv’s vergeleken`)}</small>
            </li>
          ))}
          <li className="tvh-techno-duel">
            <Link href={QLED_OLED}>{L('QLED ou OLED ?', 'OLED of QLED?')}</Link>
            <span>{L('Le comparatif, prix à l’appui', 'De vergelijking, met de prijzen')}</span>
          </li>
        </ul>
        <h3>{L('Tailles', 'Formaten')}</h3>
        <ul className="tvh-puces">
          {tailles.map((t) => (
            <li key={t.po} className={t.po === 55 || t.po === 65 ? 'fort' : undefined}>
              <Link href={t.href}>{L(`TV ${t.po} pouces`, `Tv ${t.po} inch`)}</Link>
            </li>
          ))}
        </ul>
        {budgets.length ? (
          <>
            <h3>{L('Budget', 'Budget')}</h3>
            <ul className="tvh-puces">
              {budgets.map((b) => (
                <li key={b.href} className={b.max === 800 ? 'fort' : undefined}>
                  <Link href={b.href}>{b.nom}</Link> <small>({b.n})</small>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <h3>{L('Comparatifs', 'Vergelijkingen')}</h3>
        <ul className="tvh-puces">
          {duels.map((d) => (
            <li key={d.slug}>
              <Link href={`/${d.slug}`}>
                {d.a.nom} vs {d.b.nom}
              </Link>
            </li>
          ))}
        </ul>
        <h3>{L('Marques', 'Merken')}</h3>
        <ul className="tvh-puces">
          {c.marques.map((m) => (
            <li key={m.id}>
              <Link href={nl ? `/${m.id}-tv` : `/tv-${m.id}`}>{m.nom}</Link>
            </li>
          ))}
          <li>
            <Link href={`/${c.indexMarques.slug}`}>{L('Quelle marque choisir ?', 'Welk merk kiezen?')}</Link>
          </li>
        </ul>
      </div>
    </section>
  )
}

export function Duel({ f, alertes }: { f: FichesSite; alertes: boolean }) {
  const duel = duelEnseignes(f)
  const gros = [...duel].sort((a, b) => Math.abs(b.cb - b.vb) - Math.abs(a.cb - a.vb))[0]
  if (!gros) return null
  const cbMoins = duel.filter((d) => d.cb < d.vb).length
  const vbMoins = duel.filter((d) => d.vb < d.cb).length
  const ecart = Math.round(Math.abs(gros.cb - gros.vb))
  const moinsCher = gros.cb < gros.vb ? 'Coolblue' : 'Vanden Borre'
  const date = gros.date ? jourFr(gros.date) : ''
  return (
    <section className="tv-duel" aria-labelledby="tvh-duel-t">
      <div className="wrap">
        <h2 id="tvh-duel-t">{L('Coolblue ou Vanden Borre : qui est le moins cher ?', 'Coolblue of Vanden Borre: wie is het goedkoopst?')}</h2>
        <p>{L(`Sur les ${duel.length} TV vendues dans les deux enseignes, relevé du ${date} :`, `Van de ${duel.length} tv’s die bij beide winkels te koop zijn, prijzen van ${date}:`)}</p>
        <ul className="tv-duel-l">
          <li><b>{cbMoins}</b><span>{L('moins chères chez Coolblue', 'goedkoper bij Coolblue')}</span></li>
          <li><b>{vbMoins}</b><span>{L('moins chères chez Vanden Borre', 'goedkoper bij Vanden Borre')}</span></li>
          <li><b>{duel.length - cbMoins - vbMoins}</b><span>{L('au même prix', 'aan dezelfde prijs')}</span></li>
        </ul>
        <div className="tv-bulle">
          <Zap pose="loupe" />
          <p>
            {L(`Le plus gros écart du jour : ${euros(ecart)} sur la `, `Het grootste verschil vandaag: ${euros(ecart)} op de `)}
            <Link href={gros.x.href}>{gros.x.nom}</Link>
            {L(`, moins chère chez ${moinsCher}. Sur chaque fiche, les deux prix sont côte à côte.`, `, goedkoper bij ${moinsCher}. Op elke fiche staan beide prijzen naast elkaar.`)}
            {alertes ? L(' Une alerte vous prévient d’une baisse.', ' Een prijsalarm verwittigt u als de prijs zakt.') : ''}
          </p>
        </div>
        <Achat url={gros.cb < gros.vb ? gros.cbUrl : gros.vbUrl} marchand={moinsCher} />
      </div>
    </section>
  )
}

export function Guides({ c }: { c: SiteC }) {
  const guides = [
    { href: `/${c.guide.slug}`, photo: photoTv('mur'), titre: L('Quelle TV choisir ? 4 questions avant d’acheter', 'Welke tv kopen? 4 vragen voor u koopt'), txt: L('Distance du canapé, lumière de la pièce, budget, magasin.', 'Afstand van de zetel, licht in de kamer, budget, winkel.') },
    { href: QLED_OLED, photo: photoTv('telecommande'), titre: L('QLED ou OLED : lequel pour votre salon ?', 'OLED of QLED: welke voor uw living?'), txt: L('Les différences en clair, et les prix du jour en 55 et 65 pouces.', 'De verschillen helder uitgelegd, met de prijzen van vandaag in 55 en 65 inch.') },
    { href: `/${c.indexMarques.slug}`, photo: photoTv('meuble-tv'), titre: L('Quelle marque de TV choisir ?', 'Welk tv-merk kiezen?'), txt: L('Samsung, LG, Sony, Philips, Hisense, TCL : leurs modèles et leurs prix.', 'Samsung, LG, Sony, Philips, Hisense, TCL: hun modellen en prijzen van vandaag.') },
  ]
  return (
    <section className="tvh-guides" aria-labelledby="tvh-guides-t">
      <div className="wrap">
        <h2 id="tvh-guides-t">{L('Les guides pour bien choisir', 'De gidsen om goed te kiezen')}</h2>
        <ul className="tvh-guides-l">
          {guides.map((g) => (
            <li key={g.href}>
              <Photo p={g.photo} sizes="(min-width: 900px) 33vw, 100vw" />
              <h3><Link href={g.href}>{g.titre}</Link></h3>
              <p>{g.txt}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Montrée seulement quand les alertes e-mail du site sont ouvertes (Brevo réglé, ALERTES_ENVOI=1). */
export function Alerte({ c }: { c: SiteC }) {
  return (
    <section className="tvh-alerte" aria-labelledby="tvh-alerte-t">
      <div className="wrap tvh-alerte-in">
        <div>
          <h2 id="tvh-alerte-t">{L('Être prévenu quand le prix baisse', 'Verwittigd worden als de prijs zakt')}</h2>
          <p>{L('Ouvrez la fiche de la TV qui vous plaît et indiquez votre prix : un seul e-mail, le jour où le meilleur prix passe en dessous, puis l’alerte s’arrête.', 'Open de fiche van de tv die u wilt en geef uw prijs op: één e-mail, op de dag dat de beste prijs eronder zakt, daarna stopt het alarm.')}</p>
          <Link className="tvh-btn" href={`/${c.classement.slug}`}>{L('Choisir une TV', 'Een tv kiezen')}</Link>
        </div>
        <Photo p={photoTv('canape')} sizes="(min-width: 900px) 40vw, 100vw" />
      </div>
    </section>
  )
}
