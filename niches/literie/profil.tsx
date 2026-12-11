/**
 * Profil gabarit C de Quel matelas choisir (lib/gc/profil.ts) : filtres (public, fermeté, technologie, taille), chiffres des
 * cartes, place sur l'échelle de fermeté, outils (échelle sur la fiche, simulateur sur l'accueil), textes calculés de
 * la fiche, mascotte Lolo le loir. Rien d'inventé : une valeur non publiée est dite non publiée.
 */
import { classementA, produitsA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros, noteFr } from '@/lib/ga/format'
import type { ProfilC } from '@/lib/gc/profil'
import type { TexteFicheC } from '@/lib/gc/fiche'
import type { SiteC } from '@/lib/gc/types'
import type { FichesSite, ProduitCatalogue } from '../types'
import { Coupe } from '@/components/literie/Coupe'
import { Dodo, DodoDessin } from '@/components/literie/Dodo'
import { HeroLiterie } from '@/components/literie/HeroLiterie'
import { AMBIANCE } from './ambiance'
import { caracteristiques } from './caracteristiques'
import PHOTOS from './photos-produits.json'
import { Echelle } from '@/components/literie/Echelle'
import { Simulateur, type MatelasSimu } from '@/components/literie/Simulateur'
import { NIVEAUX, zone, type Position } from './fermete'
import { TableauEssais } from '@/components/literie/TableauEssais'
import { marchandDe } from './marchands'
import { enseignesMarchands } from '@/lib/offres-niche'
import { listesLiterie } from './listes'
import { estLit, normeAttendue } from './lits'

const tx = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'string' ? (p.caracteristiques[k] as string) : null)
const nb = (p: ProduitCatalogue, k: string) => (typeof p.caracteristiques[k] === 'number' ? (p.caracteristiques[k] as number) : null)
/** Meilleur prix daté des marchands (pas d'Amazon sur ce site) ; local pour ne pas charger lib/gc/v2 depuis les niches. */
const prixV2 = (_f: FichesSite, p: ProduitCatalogue) => (p.offres ?? []).reduce<number | null>((m, o) => (o.prix !== null && (m === null || o.prix < m) ? o.prix : m), null)
/** Dossier de l'aperçu statique (APERCU_BASE) : préfixe des photos servies sans optimiseur (comme lib/gc/cartes.ts). */
const APERCU = process.env.APERCU_BASE && /^\/[a-z0-9-]+$/.test(process.env.APERCU_BASE) ? process.env.APERCU_BASE : ''
const nf = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
const PUBLICS: [string, string][] = [['adulte', 'Adulte'], ['bebe', 'Bébé'], ['enfant', 'Enfant']]
const FAMILLES: [string, string][] = [['matelas', 'Matelas'], ['sommier', 'Sommiers'], ['lit', 'Lits']]
const FERMETES: [string, string][] = [['f1', 'Moelleux à souple (1 à 4)'], ['f2', 'Équilibré à mi-ferme (5 et 6)'], ['f3', 'Ferme et plus (7 à 10)']]
const TECHNOS: [string, string][] = [['mousse', 'Mousse'], ['ressorts', 'Ressorts ensachés'], ['latex', 'Latex']]
const TAILLES: [string, string][] = [['t_90x190', '90 × 190'], ['t_90x200', '90 × 200'], ['t_140x190', '140 × 190'], ['t_140x200', '140 × 200'], ['t_160x200', '160 × 200'], ['t_180x200', '180 × 200'], ['t_60x120', '60 × 120 (bébé)'], ['t_70x140', '70 × 140 (bébé)']]
const TYPES_LIT: [string, string][] = [['cabane', 'Lit cabane'], ['superpose', 'Lit superposé'], ['mezzanine', 'Mezzanine'], ['sol', 'Lit au sol'], ['evolutif', 'Lit évolutif'], ['berceau', 'Berceau'], ['cododo', 'Cododo'], ['lit', 'Lit simple']]
const typeLitTxt = (p: ProduitCatalogue) => TYPES_LIT.find(([k]) => k === p.caracteristiques.type_lit)?.[1] ?? null
const BUDGETS: [string, string][] = [['b1', 'Moins de 300 €'], ['b2', '300 à 700 €'], ['b3', '700 à 1 200 €'], ['b4', 'Plus de 1 200 €']]
const budget = (v: number | null) => (v === null ? '' : v < 300 ? 'b1' : v < 700 ? 'b2' : v < 1200 ? 'b3' : 'b4')

export const echelleDe = (p: ProduitCatalogue) => nb(p, 'fermete_echelle')
const fermeteCle = (p: ProduitCatalogue) => {
  const n = echelleDe(p)
  return n === null ? '' : n <= 4 ? 'f1' : n <= 6 ? 'f2' : 'f3'
}
const techno = (p: ProduitCatalogue) => {
  const t = (tx(p, 'technologie') ?? '').toLowerCase()
  return [t.includes('ressort') && 'ressorts', t.includes('latex') && 'latex', t && !t.includes('ressort') && !t.includes('latex') && 'mousse'].filter(Boolean) as string[]
}
const estMatelas = (p: ProduitCatalogue) => p.caracteristiques.famille === 'matelas'
const publicTxt: Record<string, string> = { adulte: 'adulte', bebe: 'bébé', enfant: 'enfant' }

/** « Ferme, 7/10 sur l'échelle » ou « fermeté non placée ». */
export const fermeteTxt = (p: ProduitCatalogue) => {
  const n = echelleDe(p)
  return n !== null ? `${NIVEAUX[n - 1].nom}, ${n}/10 sur l’échelle` : tx(p, 'fermete_mot') ? 'Deux fermetés ou fermeté non placée' : 'Fermeté non publiée'
}

function specs(p: ProduitCatalogue): string {
  if (!estMatelas(p)) {
    const d = tx(p, 'dimensions')?.split(', ') ?? []
    const tailles = d.length > 1 ? `${d.length} tailles, de ${d[0]} à ${d[d.length - 1]}` : d[0]
    return [p.caracteristiques.famille === 'lit' ? typeLitTxt(p) : null, tx(p, 'materiaux')?.split(/[;,(]/)[0]?.trim(), tailles, nb(p, 'garantie_ans') ? `garantie ${nb(p, 'garantie_ans')} ans` : null].filter(Boolean).join(' · ') || 'Lit'
  }
  const ep = nb(p, 'epaisseur_cm')
  return [tx(p, 'technologie')?.split('(')[0]?.trim(), ep ? `${nf(ep)} cm` : null, nb(p, 'essai_nuits') ? `${nb(p, 'essai_nuits')} nuits d’essai` : null].filter(Boolean).join(' · ')
}

const textePublic = (p: ProduitCatalogue) => publicTxt[String(p.caracteristiques.public)] ?? ''

/** Matelas placés sur l'échelle, pour le simulateur (adulte seulement : bébé et enfant ont leurs règles de sécurité).
 *  Données des cartes (09/12/2026) : photo du marchand servie par le site, note, meilleur prix daté et lien marchand /go/. */
export function matelasSimu(f: FichesSite): MatelasSimu[] {
  return produitsA(f)
    .filter((x) => estMatelas(x.p) && x.p.caracteristiques.public === 'adulte' && echelleDe(x.p) !== null)
    .map((x) => {
      const offres = enseignesMarchands(x.p) // pas d'Amazon sur ce site ; lib/gc/enseignes importe niche.config (boucle)
      const b = offres.filter((o) => o.prix !== null).sort((a, c) => (a.prix as number) - (c.prix as number))[0]
      const lien = b ?? offres[0]
      const ph = (PHOTOS as Record<string, { src: string; marchand: string; largeur: number; hauteur: number }>)[x.p.id]
      return {
        id: x.p.id,
        nom: x.nom,
        href: x.href,
        n: echelleDe(x.p)!,
        note: x.note.note,
        noteTxt: x.note.note !== null ? `${noteFr(x.note.note)}/10` : null,
        prix: b ? `${euros(b.prix as number)} en ${String(b.detail ?? '').split(' · ')[0].replace(/ /g, '\u00a0')}`.replace(/ en $/, '') : null,
        releve: b?.date ? `relevé le ${b.date.slice(0, 10).split('-').reverse().slice(0, 2).join('/')}` : null,
        photo: ph ? { src: `${APERCU}${ph.src}`, w: ph.largeur, h: ph.hauteur, credit: ph.marchand } : null,
        go: lien && !x.p.horsVente ? { href: lien.go, label: `Voir chez ${lien.marchand}` } : null,
      }
    })
}

/**
 * « Achetez-le si » / « Évitez-le si » (propriétaire, 09/12) : un profil de dormeur réel (position, poids, couple, budget,
 * chaleur), jamais une reformulation de la fiche. Position et poids viennent de la règle du site (zone(kg, position) de
 * ./fermete) appliquée à la place du matelas sur l'échelle ; couple = taille 160 ou 180 vendue ; budget = prix du jour
 * parmi les modèles du même groupe ; chaleur = ressorts ensachés (l'air circule dans le cœur, guide « Bien choisir »).
 * Phrases séparées par « ; » : la fiche les affiche en liste.
 */
const POS_TXT: Record<Exclude<Position, 'mixte'>, string> = { cote: 'sur le côté', dos: 'sur le dos', ventre: 'sur le ventre' }
const POS = Object.keys(POS_TXT) as (keyof typeof POS_TXT)[]
const ouListe = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} ou ${l[l.length - 1]}` : l[0] ?? '')
const memeGroupe = (f: FichesSite, x: ProduitA) => produitsA(f).filter((y) => y.p.caracteristiques.public === x.p.caracteristiques.public && y.p.caracteristiques.famille === x.p.caracteristiques.famille)
const dans = (n: number, kg: number, q: keyof typeof POS_TXT) => n >= zone(kg, q)[0] && n <= zone(kg, q)[1]

/** Dormeurs à qui la fermeté n convient : la tranche 60-90 kg d'abord, puis une seule exception (plus léger ou plus lourd). */
function dormeursOui(n: number): string | null {
  const moyen = POS.filter((q) => dans(n, 75, q))
  const lourd = POS.filter((q) => !moyen.includes(q) && dans(n, 100, q))
  const leger = POS.filter((q) => !moyen.includes(q) && dans(n, 50, q))
  const base = moyen.length === 3 ? 'vous pesez de 60 à 90 kg, quelle que soit votre position' : moyen.length ? `vous dormez ${ouListe(moyen.map((q) => POS_TXT[q]))} et pesez de 60 à 90 kg` : null
  const autre = lourd.length ? `${ouListe(lourd.map((q) => POS_TXT[q]))} au-delà de 90 kg` : leger.length ? `${ouListe(leger.map((q) => POS_TXT[q]))} sous 60 kg` : null
  if (base && autre) return `${base}, ou ${moyen.length === 3 ? 'dormez ' : ''}${autre}`
  return base ?? (autre ? `vous dormez ${autre}` : null)
}

/** Dormeurs de 60 à 90 kg hors de la zone conseillée : position, zone de la règle et place du matelas (2 au plus). */
function dormeursNon(n: number): string[] {
  return POS.filter((q) => !dans(n, 75, q))
    .slice(0, 2)
    .map((q) => {
      const [a, b] = zone(75, q)
      return `vous dormez ${POS_TXT[q]} et pesez de 60 à 90 kg : la règle du site conseille ${a} à ${b} sur 10, il est à ${n}${n > b ? ', trop ferme' : ', trop moelleux'}`
    })
}

function profilsAchat(f: FichesSite, x: ProduitA): { pour: string | null; contre: string[] } {
  const p = x.p
  const c = p.caracteristiques
  const pour: string[] = []
  const contre: string[] = []
  const dims = (tx(p, 'dimensions')?.split(', ') ?? []).map((d) => d.replace('×', ' × '))
  const pr = prixV2(f, p)
  const groupe = memeGroupe(f, x).map((y) => prixV2(f, y.p)).filter((v): v is number => v !== null).sort((u, v) => u - v)
  const quart = groupe.length >= 4 ? groupe[Math.floor(groupe.length / 4)] : null
  const taille = String(p.offres?.[0]?.detail ?? '').split(' · ')[0]
  if (estMatelas(p) && c.public === 'adulte') {
    const n = echelleDe(p)
    if (n !== null) {
      const oui = dormeursOui(n)
      if (oui) pour.push(oui)
      contre.push(...dormeursNon(n))
    } else contre.push('vous voulez connaître la fermeté avant d’acheter : la marque ne la place pas sur une échelle chiffrée')
    if (/ressorts/i.test(tx(p, 'technologie') ?? '')) pour.push('vous avez chaud la nuit : les ressorts laissent l’air circuler dans le matelas')
  }
  if (c.famille === 'sommier' && dims.length) pour.push(`votre matelas fait ${ouListe(dims)}`)
  else if (c.public === 'adulte') {
    const double = dims.filter((d) => /^(160|180) ×/.test(d))
    if (double.length) pour.push(`vous dormez à deux : il existe en ${ouListe(double)}`)
  }
  if (c.public === 'bebe' && c.famille === 'matelas' && dims.length) pour.push(`votre lit bébé fait ${ouListe(dims)} : le matelas doit en avoir la taille exacte`)
  if (c.public !== 'adulte' && (c.famille === 'lit' || c.public === 'enfant') && tx(p, 'age')) pour.push(`votre enfant a l’âge indiqué par ${p.marque} : ${tx(p, 'age')}`)
  if (pr !== null && quart !== null && pr <= quart) pour.push(`votre budget s’arrête à ${euros(Math.ceil(pr / 50) * 50)}${taille ? ` en ${taille}` : ''}`)
  return { pour: pour.length ? pour.join(' ; ') : null, contre }
}

function texteFiche(f: FichesSite, x: ProduitA): TexteFicheC {
  const p = x.p
  const m = marchandDe(p.offres?.[0]?.marchand ?? '')
  const n = echelleDe(p)
  const pub = textePublic(p)
  const faq: { q: string; r: string }[] = []
  const questions: { h2: string; p: string }[] = []
  const essai = nb(p, 'essai_nuits')
  if (m?.essai) faq.push({ q: `Peut-on essayer ${x.nom} chez soi ?`, r: `${m.nom} annonce ${m.essai.nuits} nuits : ${m.essai.detail || 'à partir de la livraison'} ${m.retour ? (m.retour.gratuit ? m.retour.detail : m.retour.gratuit === false ? 'Le retour est à la charge du client.' : 'La gratuité du retour n’est pas écrite.') : ''}`.trim() })
  const o = p.offres?.[0]
  if (o) faq.push({ q: `Combien coûte ${x.nom} ?`, r: `${euros(o.prix)} en ${String(o.detail ?? '').split(' · ')[0] || 'taille de référence'} chez ${o.marchand}, au relevé du ${dateFr(o.date)}. Tailles vendues : ${tx(p, 'dimensions') ?? 'non relevées'}. Le prix du marchand au clic fait foi.` })
  if (estMatelas(p)) {
    const dens = nb(p, 'densite_max_kg_m3')
    faq.push({ q: `Quelle densité pour ${x.nom} ?`, r: dens ? `La mousse la plus dense de la fiche annonce ${dens} kg/m³. La densité dit la tenue dans le temps d’une mousse, pas sa fermeté.` : 'La fiche ne publie pas la densité des mousses. C’est un point à demander au marchand avant d’acheter.' })
    if (p.caracteristiques.public === 'adulte') {
      questions.push({
        h2: `Pour quel dormeur ${x.nom} est-il fait ?`,
        p: n !== null
          ? `Placé à ${n}/10 sur l’échelle (${NIVEAUX[n - 1].nom.toLowerCase()}). Selon la règle du site, ${n <= 6 ? 'il convient d’abord aux dormeurs sur le côté de 60 à 90 kg, dont l’épaule et la hanche doivent s’enfoncer' : 'il convient d’abord aux dormeurs sur le dos ou le ventre, et aux personnes de plus de 90 kg'}. Le simulateur de la page refait le calcul avec votre poids et votre position.`
          : `La marque ne donne pas une seule fermeté${tx(p, 'fermete_mot') ? ` (« ${tx(p, 'fermete_mot')} »)` : ''} : il n’est pas placé sur l’échelle. Lisez la description des deux faces avant de choisir, et gardez l’essai à domicile en tête.`,
      })
    } else {
      questions.push({
        h2: `Ce matelas ${pub} est-il assez ferme ?`,
        p: p.caracteristiques.public === 'bebe'
          ? `La Haute Autorité de santé et Santé publique France demandent un matelas ferme, aux dimensions exactes du lit, sans oreiller ni couette. ${tx(p, 'fermete_mot') ? `${p.marque} annonce « ${tx(p, 'fermete_mot')} ».` : `${p.marque} ne publie pas de mot de fermeté sur la fiche lue.`}${tx(p, 'certifications')?.includes('16890') ? ' La fiche cite la norme NF EN 16890, qui encadre les matelas de lit d’enfant.' : ''}`
          : `Aucune règle officielle ne fixe la fermeté d’un matelas d’enfant après 3 ans. ${tx(p, 'fermete_mot') ? `${p.marque} annonce « ${tx(p, 'fermete_mot')} »${tx(p, 'fermete_detail') ? ` (${tx(p, 'fermete_detail')})` : ''}.` : tx(p, 'fermete_detail') ? `${p.marque} précise : ${tx(p, 'fermete_detail')}.` : 'La fiche ne publie pas de fermeté.'}`,
      })
    }
  } else {
    if (p.caracteristiques.famille === 'sommier') questions.push({ h2: `Quel matelas poser sur ce sommier ?`, p: `Un matelas de la même taille que le sommier : ${tx(p, 'dimensions') ?? 'taille non relevée'}. La fermeté se choisit avec le simulateur, d’après votre poids et votre position.` })
    else questions.push({ h2: `Quel matelas pour ${x.nom} ?`, p: `Un matelas aux dimensions exactes du sommier : ${tx(p, 'dimensions') ?? 'taille non relevée'}. ${tx(p, 'materiaux') ?? ''}`.trim() })
  }
  if (m?.garantie) faq.push({ q: `Quelle garantie pour ${x.nom} ?`, r: `${nb(p, 'garantie_ans') ? `${nb(p, 'garantie_ans')} ans selon la fiche. ` : ''}${m.garantie.detail}` })
  const moins = classementA(f).find((y) => y.p.id !== x.p.id && y.p.caracteristiques.public === p.caracteristiques.public && y.p.caracteristiques.famille === p.caracteristiques.famille && (prixV2(f, y.p) ?? Infinity) < (prixV2(f, p) ?? 0) - 50 && (y.note.note ?? 0) >= (x.note.note ?? 0))
  const contre = moins ? `Vous voulez dépenser moins : ${moins.nom} est noté ${noteFr(moins.note.note as number)}/10 pour ${euros(prixV2(f, moins.p) as number)}.` : essai !== null && essai < 100 ? `Vous voulez un long essai : ${m?.nom ?? p.marque} annonce ${essai} nuits, d’autres marchands en donnent 100.` : null
  const manques = x.note.manques
  const liste = manques.join(', ').replace(/fsc ou pefc/, 'FSC ou PEFC')
  // Ligne de fiabilité : part des points de la note qui reposent sur une donnée publiée ; jamais de page de méthode.
  const inconnu = x.note.note === null
    ? `Pas de note : ${x.note.confiance} % seulement des critères sont connus${p.sources.some((s) => /catalogue/i.test(s.label)) ? ', car le site n’a lu que la page catalogue du marchand (nom, tailles, prix)' : ''}. Non publiés : ${liste}.`
    : manques.length
      ? `Fiabilité de la note : ${x.note.confiance} %. La fiche ne publie pas : ${liste} ; ces critères ne comptent ni pour ni contre.`
      : `Fiabilité de la note : ${x.note.confiance} %, chaque critère a été vérifié sur la fiche.`
  const prof = profilsAchat(f, x)
  const evitez = [...prof.contre, ...(contre ? [contre.replace(/\.$/, '')] : [])].join(' ; ') || null
  return { pour: prof.pour, contre: evitez, inconnu, questions, faq }
}

function points(f: FichesSite, x: ProduitA) {
  const p = x.p
  const m = marchandDe(p.offres?.[0]?.marchand ?? '')
  const forts: string[] = []
  const defauts: string[] = []
  const lit = estLit(p)
  const essai = lit ? nb(p, 'lit_essai') : nb(p, 'essai_nuits')
  if (lit) {
    const norme = normeAttendue(p)
    if (norme && nb(p, 'lit_norme') === 1) forts.push(`Norme ${norme.nom.split(' (')[0]} annoncée sur la fiche`)
    else if (norme && nb(p, 'lit_norme') === 0) defauts.push(`Norme ${norme.nom.split(' (')[0]} non annoncée sur la fiche`)
    if (nb(p, 'lit_age') === 0 && tx(p, 'age')) defauts.push('Âge conseillé sous les 6 ans exigés pour un lit en hauteur')
    if (nb(p, 'lit_taille') === 0) defauts.push(`Matelas en taille peu courante (${tx(p, 'dimensions')})`)
    if (nb(p, 'lit_essai') === 0 && nb(p, 'essai_nuits')) defauts.push('L’essai ne couvre que l’échange du matelas')
  }
  if (essai && essai >= 100) forts.push(`${essai} nuits d’essai chez ${m?.nom ?? p.marque}`)
  else if (essai) defauts.push(`${essai} nuits d’essai seulement`)
  if (m?.retour?.gratuit) forts.push(m.retour.court ?? `Retour gratuit chez ${m.nom}`)
  else if (m?.retour?.gratuit === false) defauts.push('Retour à la charge du client')
  const g = nb(p, 'garantie_ans')
  if (g && g >= 10) forts.push(`Garantie de ${g} ans`)
  else if (g && g <= 2) defauts.push(`Garantie de ${g} ans`)
  if (lit ? nb(p, 'lit_label_bois') === 1 : tx(p, 'certifications')) forts.push(lit ? 'Bois certifié FSC ou PEFC' : `Labels : ${tx(p, 'certifications')}`)
  if (estMatelas(p) && p.caracteristiques.densites_publiees === 1) forts.push('Densité des mousses publiée couche par couche')
  else if (estMatelas(p)) defauts.push('Densité des mousses non publiée')
  if (p.caracteristiques.fabrication_fr === 1) forts.push('Fabriqué en France')
  if (estMatelas(p) && echelleDe(p) === null) defauts.push('Fermeté non placée sur l’échelle commune')
  const pr = prixV2(f, p)
  if (pr !== null && pr >= 1500) defauts.push(`${euros(pr)} en taille de référence`)
  return { forts: forts.slice(0, 4), defauts: defauts.slice(0, 3) }
}

/** Ce que x apporte de plus que y d'après les deux fiches (verdict « faut-il acheter »), du plus concret au moins concret. */
function ecart(_f: FichesSite, x: ProduitA, y: ProduitA): string[] {
  const a = x.p
  const b = y.p
  const out: string[] = []
  const plus = (k: string, seuil: number, txt: (u: number, v: number | null) => string) => {
    const u = nb(a, k)
    const v = nb(b, k)
    if (u !== null && (v === null ? u > 0 : u - v >= seuil)) out.push(txt(u, v))
  }
  const contre = (v: number | null, unite: string) => (v === null ? ' (non publié sur l’autre)' : ` contre ${nf(v)}\u00a0${unite}`)
  const zones = (p: ProduitCatalogue) => Number(/(\d+)\s*zones/.exec(tx(p, 'zones') ?? '')?.[1] ?? 0)
  const couches = (p: ProduitCatalogue) => (tx(p, 'couches') ?? '').split(' ; ').filter(Boolean).length
  if (estMatelas(a)) {
    if (tx(a, 'ressorts') === 'oui' && tx(b, 'ressorts') !== 'oui') out.push('des ressorts ensachés sous les mousses')
    if (zones(a) > zones(b)) out.push(`un soutien en ${zones(a)}\u00a0zones${zones(b) ? ` contre ${zones(b)}` : ''}`)
    plus('epaisseur_cm', 2, (u, v) => `${nf(u)}\u00a0cm d’épaisseur${contre(v, 'cm')}`)
    const memoire = (p: ProduitCatalogue) => /mémoire de forme/i.test(tx(p, 'couches') ?? '')
    if (memoire(a) && !memoire(b)) out.push('une couche à mémoire de forme')
    if (couches(a) - couches(b) >= 1 && couches(b) > 0) out.push(`${couches(a)}\u00a0couches contre ${couches(b)}`)
    plus('densite_max_kg_m3', 5, (u, v) => `une mousse à ${u}\u00a0kg/m³${contre(v, 'kg/m³')}`)
  } else if (estLit(a)) {
    if (nb(a, 'lit_norme') === 1 && nb(b, 'lit_norme') !== 1) out.push('la norme de sécurité annoncée')
    if (nb(a, 'lit_label_bois') === 1 && nb(b, 'lit_label_bois') !== 1) out.push('du bois certifié FSC ou PEFC')
  }
  plus('garantie_ans', 2, (u, v) => `une garantie de ${u}\u00a0ans${contre(v, 'ans')}`)
  plus(estLit(a) ? 'lit_essai' : 'essai_nuits', 30, (u, v) => `${u}\u00a0nuits d’essai${contre(v, 'nuits')}`)
  if (a.caracteristiques.fabrication_fr === 1 && b.caracteristiques.fabrication_fr !== 1) out.push('une fabrication en France')
  if (tx(a, 'dehoussable') === 'oui' && tx(b, 'dehoussable') !== 'oui') out.push('une housse qui s’enlève')
  const ma = marchandDe(a.offres?.[0]?.marchand ?? '')
  const mb = marchandDe(b.offres?.[0]?.marchand ?? '')
  if (ma?.retour?.gratuit && !mb?.retour?.gratuit) out.push('le retour gratuit')
  // Fermeté différente : pas un avantage, un profil (« plus ferme, pour le dos ou le ventre »).
  const fa = echelleDe(a)
  const fb = echelleDe(b)
  if (estMatelas(a) && fa !== null && fb !== null && fa !== fb)
    out.push(`une fermeté ${fa > fb ? 'plus ferme, pour dormir sur le dos ou le ventre' : 'plus douce, pour dormir sur le côté'} (${fa}/10 contre ${fb}/10)`)
  return out
}

/** Pastilles de type sous les chiffres clés : public et technologie (les chiffres sont dans chiffresFiche). */
function pastilles(x: ProduitA): string[] {
  const p = x.p
  return [
    `${(publicTxt[String(p.caracteristiques.public)] ?? '').replace(/^./, (c) => c.toUpperCase())}`,
    estLit(p) ? typeLitTxt(p) : null,
    tx(p, 'technologie')?.split('(')[0]?.trim() ?? null,
    p.caracteristiques.fabrication_fr === 1 ? 'Fabriqué en France' : null,
  ].filter((t): t is string => Boolean(t)).slice(0, 4)
}

/** Chiffres clés en tête de fiche (propriétaire, 09/12) : prix dans la taille relevée, nuits d'essai, épaisseur, fermeté. */
function chiffresFiche(f: FichesSite, x: ProduitA): { label: string; valeur: string }[] {
  const p = x.p
  const pr = prixV2(f, p)
  const taille = String(p.offres?.[0]?.detail ?? '').split(' · ')[0]
  const n = echelleDe(p)
  const essai = estLit(p) ? nb(p, 'lit_essai') : nb(p, 'essai_nuits')
  const out: ({ label: string; valeur: string } | null)[] = [
    pr !== null ? { label: taille ? `Prix en ${taille}` : 'Prix du jour', valeur: euros(pr) } : null,
    essai ? { label: 'Essai', valeur: `${essai}\u00a0nuits` } : null,
    nb(p, 'epaisseur_cm') ? { label: 'Épaisseur', valeur: `${nf(nb(p, 'epaisseur_cm')!)}\u00a0cm` } : null,
    n !== null ? { label: 'Fermeté', valeur: `${n}/10` } : null,
    !essai && nb(p, 'garantie_ans') ? { label: 'Garantie', valeur: `${nb(p, 'garantie_ans')}\u00a0ans` } : null,
  ]
  return out.filter((c): c is { label: string; valeur: string } => c !== null)
}

const adultesA = (f: FichesSite) => produitsA(f).filter((x) => estMatelas(x.p) && x.p.caracteristiques.public === 'adulte')

function Accueil({ c, f }: { c: SiteC; f: FichesSite }) {
  return (
    <>
      <HeroLiterie titre={c.accueil.titre} texte={c.accueil.texte} classement={`/${c.classement.slug}`} outil={<Simulateur matelas={matelasSimu(f)} classement={`/${c.classement.slug}`} />} />
    </>
  )
}

export const profil: ProfilC = {
  budgets: BUDGETS,
  budget,
  titreUsages: 'Par public et par dormeur',
  tris: [['note:desc', 'Mieux notés'], ['prixv:asc', 'Prix croissant'], ['prixv:desc', 'Prix décroissant'], ['ferm:desc', 'Plus ferme'], ['ferm:asc', 'Plus moelleux']],
  finDescFiche: 'place sur l’échelle de fermeté commune, nuits d’essai et garantie',
  // Fiches : la fermeté ne concerne que les matelas ; lits et sommiers parlent dimensions (09/12/2026, 160 signes au plus).
  descFiche: ({ nom, categorie }) =>
    categorie === 'matelas'
      ? `Avis ${nom} : prix du jour, fermeté sur une échelle commune, points forts, défauts, nuits d’essai et garantie.`
      : `Avis ${nom} : prix du jour, dimensions, points forts, défauts, essai et garantie selon le marchand.`,
  criteresMarque: 'fermeté sur une échelle commune, nuits d’essai, retour, garantie',
  // Mon Lit Cabane en lien partenaire depuis le 10/12/2026 (niches/literie/marchands.ts) : la mention dit vrai pour les
  // marchands affichés dans le bloc, jamais « aucune commission » à côté d'un lien partenaire.
  mentionLiens: (ms) => {
    const part = ms.filter((m) => marchandDe(m)?.affilie)
    if (!part.length) return 'Liens simples vers le marchand : le site ne touche aucune commission sur cet achat.'
    if (part.length === ms.length) return 'Lien partenaire : si vous achetez, le site touche une commission, sans surcoût pour vous.'
    return `Lien ${part.join(', ')} partenaire (commission pour le site, sans surcoût pour vous) ; les autres liens sont simples, sans commission.`
  },
  majPrix: 'Prix relevés sur le site de chaque marchand, avec la date du relevé, dans la taille indiquée.',
  groupe: (p) => {
    const pub = String(p.caracteristiques.public ?? '')
    const fam = String(p.caracteristiques.famille ?? 'matelas')
    if (fam === 'sommier') return { cle: 'sommier', nom: 'sommiers notés' }
    const lit = fam === 'lit'
    return { cle: `${lit ? 'lit' : 'matelas'}-${pub}`, nom: `${lit ? 'lits' : 'matelas'} ${publicTxt[pub] ?? ''} notés`.replace('  ', ' ') }
  },
  aideListe: 'Filtrez par public, fermeté, technologie et taille ; chaque carte donne la place du matelas sur l’échelle de fermeté commune.',
  filtres: [
    { nom: 'famille', titre: 'Produit', items: FAMILLES, test: (_f, p, v) => p.caracteristiques.famille === v },
    { nom: 'public', titre: 'Pour qui', items: PUBLICS, test: (_f, p, v) => p.caracteristiques.public === v },
    { nom: 'fermete', titre: 'Fermeté (échelle commune)', items: FERMETES, test: (_f, p, v) => fermeteCle(p) === v },
    { nom: 'techno', titre: 'Technologie', items: TECHNOS, test: (_f, p, v) => techno(p).includes(v) },
    { nom: 'taille', titre: 'Taille', items: TAILLES, test: (_f, p, v) => p.caracteristiques[v] === 'oui' },
    { nom: 'type', titre: 'Type de lit', items: TYPES_LIT, test: (_f, p, v) => p.caracteristiques.type_lit === v },
  ],
  attrs: (p) => ({ famille: String(p.caracteristiques.famille ?? ''), public: String(p.caracteristiques.public ?? ''), fermete: fermeteCle(p), techno: techno(p).join(' '), taille: TAILLES.filter(([k]) => p.caracteristiques[k] === 'oui').map(([k]) => k).join(' '), type: String(p.caracteristiques.type_lit ?? '') }),
  attrsFin: (p) => ({ ferm: echelleDe(p) === null ? '' : String(echelleDe(p)) }),
  trouvez: [
    {
      groupe: 'Pour qui',
      cartes: { Adulte: { icone: 'User' }, Bébé: { icone: 'Baby' }, Enfant: { icone: 'Smile' } },
      plus: [{ lien: 'matelas-dormeur-cote', label: 'Dormeur sur le côté', icone: 'BedSingle' }, { lien: 'lit-enfant', label: 'Lits enfant', icone: 'Tent' }, { lien: 'lit-bebe', label: 'Lit bébé', icone: 'Moon' }],
    },
    {
      groupe: 'Fermeté',
      titre: 'Fermeté et matière',
      cartes: {
        'Moelleux à souple (1 à 4)': { icone: 'Cloud', label: 'Moelleux à souple', detail: '1 à 4 sur l’échelle' },
        'Équilibré à mi-ferme (5 et 6)': { icone: 'Scale', label: 'Équilibré', detail: '5 et 6 sur l’échelle' },
        'Ferme et plus (7 à 10)': { icone: 'Mountain', label: 'Ferme', detail: '7 à 10 sur l’échelle' },
      },
      plus: [{ lien: 'matelas-ressorts-ensaches', label: 'Ressorts ensachés', icone: 'Layers' }, { lien: 'techno=mousse', label: 'Mousse', icone: 'Feather' }, { lien: 'techno=latex', label: 'Latex', icone: 'Leaf' }],
    },
    { groupe: 'Taille', cartes: Object.fromEntries(TAILLES.map(([, l]) => [l, { icone: l.startsWith('90') ? 'BedSingle' : l.includes('bébé') ? 'Baby' : 'BedDouble' }])) },
  ],
  panneau: ({ a, n, budget: b }) => [
    { titre: 'Pour qui', liens: PUBLICS.map(([k, l]) => ({ href: a(`public=${k}`), label: l, n: n((p) => p.caracteristiques.public === k) })) },
    { titre: 'Fermeté', liens: FERMETES.map(([k, l]) => ({ href: a(`fermete=${k}`), label: l, n: n((p) => fermeteCle(p) === k) })) },
    { titre: 'Taille', liens: TAILLES.map(([k, l]) => ({ href: a(`taille=${k}`), label: l, n: n((p) => p.caracteristiques[k] === 'oui') })) },
    b,
  ],
  specs,
  court: (p) => (estMatelas(p) ? fermeteTxt(p) : specs(p)),
  repere: (p) => (estMatelas(p) ? { txt: fermeteTxt(p), r: null } : null),
  comparateur: false,
  /** Photos des marchands (accord du propriétaire, 08/12/2026), webp 800 px servis par le site ; sinon la coupe. */
  photoProduit: (p) => (PHOTOS as Record<string, { src: string; marchand: string; largeur: number; hauteur: number }>)[p.id] ?? null,
  visuel: (p) => <Coupe p={p} />,
  arianeFiche: (p) => (p.caracteristiques.famille === 'sommier' ? { href: '/sommier', label: 'Sommiers' } : p.caracteristiques.famille === 'lit' && p.caracteristiques.type_lit === 'cabane' && p.caracteristiques.public === 'enfant' ? { href: '/lit-cabane', label: 'Lit cabane' } : p.caracteristiques.famille === 'lit' && p.caracteristiques.public === 'enfant' ? { href: '/lit-enfant', label: 'Lits enfant' } : p.caracteristiques.famille === 'lit' && p.caracteristiques.public === 'bebe' ? { href: '/lit-bebe', label: 'Lit bébé' } : null),
  lignesFiche: (p) =>
    p.caracteristiques.famille === 'sommier'
      ? ['technologie', 'dimensions', 'materiaux', 'hauteur', 'fabrication', 'essai_nuits', 'garantie_ans']
      : p.caracteristiques.famille === 'lit'
        ? ['dimensions', 'materiaux', 'hauteur', 'age', 'options_lit', 'certifications', 'fabrication', 'essai_nuits', 'garantie_ans']
        : caracteristiques.map((c) => c.id).filter((id) => id !== 'options_lit'),
  texteFiche,
  points,
  pastilles,
  chiffresFiche,
  ecart,
  outilFiche: (_f, x) =>
    estMatelas(x.p)
      ? {
          h2: `Quelle fermeté pour ${x.nom} ?`,
          contenu: <Echelle n={echelleDe(x.p)} nom={x.nom} source={echelleDe(x.p) !== null ? `« ${tx(x.p, 'fermete_mot')?.split(/[;(]/)[0]?.trim()} » annoncé par ${x.p.marque}` : undefined} />,
        }
      : null,
  alternative: {
    titreMoins: 'Moins chers, même public',
    titre: 'Plus longs à essayer chez soi',
    vide: 'Aucun modèle du même public avec un essai plus long.',
    meme: (a, b) => a.caracteristiques.public === b.caracteristiques.public && a.caracteristiques.famille === b.caracteristiques.famille,
    liste: (_f, x, autres) => autres.filter((y) => (nb(y.p, 'essai_nuits') ?? 0) > (nb(x.p, 'essai_nuits') ?? 0)).sort((a, b) => (b.note.note ?? 0) - (a.note.note ?? 0)).slice(0, 3),
    motif: (y) => `${nb(y.p, 'essai_nuits') ?? '?'} nuits d’essai${y.note.note !== null ? ` · ${noteFr(y.note.note)}/10` : ''}`,
  },
  sectionsMarque: (f, marque, notes) => {
    const prix = notes.map((x) => ({ x, p: prixV2(f, x.p) })).filter((y): y is { x: ProduitA; p: number } => y.p !== null).sort((a, b) => a.p - b.p)
    const out = []
    if (notes.length) {
      const pub = (k: string) => notes.filter((x) => x.p.caracteristiques.public === k)
      out.push({
        h2: `La gamme ${marque} suivie par le site`,
        p: [
          `${notes.length} produit${notes.length > 1 ? 's' : ''} suivi${notes.length > 1 ? 's' : ''} : ${PUBLICS.map(([k, l]) => (pub(k).length ? `${pub(k).length} ${l.toLowerCase()}` : '')).filter(Boolean).join(', ')}.`,
          ...(prix.length >= 2 ? [`Les prix relevés vont de ${euros(prix[0]!.p)} (${prix[0]!.x.nom}) à ${euros(prix[prix.length - 1]!.p)} (${prix[prix.length - 1]!.x.nom}), chacun dans sa taille de référence.`] : []),
        ],
      })
      const places = notes.filter((x) => echelleDe(x.p) !== null)
      if (places.length) out.push({ h2: `Où se placent les matelas ${marque} sur l’échelle ?`, p: [`${places.length} matelas ${marque} placé${places.length > 1 ? 's' : ''} sur l’échelle commune de 1 (très moelleux) à 10 (très ferme), d’après le mot de fermeté de chaque fiche.`], liste: places.map((x) => `${x.nom} : ${echelleDe(x.p)}/10, d’après le mot « ${tx(x.p, 'fermete_mot')?.split(/[;(]/)[0]?.trim()} » de la fiche.`) })
    }
    return out
  },
  mdx: (f) => ({
    Echelle: (p) => <Echelle n={p.n ? Number(p.n) : null} compare={p.compare !== 'non'} />,
    Simulateur: () => (f ? <Simulateur matelas={matelasSimu(f)} classement="/meilleur-matelas" /> : null),
    TableauEssais: () => <TableauEssais />,
  }),
  accueil: (c, f) => <Accueil c={c} f={f} />,
  accueilCro: {
    items: adultesA,
    conseil: { titre: 'Le modèle conseillé', sous: 'Le matelas adulte le mieux noté qui a un prix relevé aujourd’hui.', photo: AMBIANCE.cote },
    pourQui: [
      { href: '/meilleur-matelas', titre: 'Adulte', texte: 'Toutes tailles, de 90 × 190 à 180 × 200', photo: AMBIANCE.chambre },
      { href: '/matelas-bebe', titre: 'Bébé', texte: 'Matelas 60 × 120 et 70 × 140, règles de la HAS', photo: AMBIANCE.bebeLit },
      { href: '/lit-cabane', titre: 'Enfant', texte: 'Lits cabanes, lits superposés, matelas 90 × 190', photo: AMBIANCE.enfant },
    ],
    troisTitre: '3 matelas adulte pour commencer',
    photoAlerte: AMBIANCE.lampe,
    photos: [AMBIANCE.couple],
  },
  listes: listesLiterie(matelasSimu),
  titreTroisGuide: '3 modèles pour votre profil',
  faqListe: (_f, items, un) => {
    const faq: { q: string; r: string }[] = []
    const places = items.filter((x) => echelleDe(x.p) !== null).sort((a, b) => echelleDe(b.p)! - echelleDe(a.p)!)
    if (places.length >= 2) faq.push({ q: `Quel est le ${un} le plus ferme ?`, r: `${places[0]!.nom}, placé à ${echelleDe(places[0]!.p)}/10 sur l’échelle commune. Le plus moelleux de la liste est ${places[places.length - 1]!.nom}, à ${echelleDe(places[places.length - 1]!.p)}/10. ${items.length - places.length ? `${items.length - places.length} modèle${items.length - places.length > 1 ? 's ne sont' : ' n’est'} pas placé${items.length - places.length > 1 ? 's' : ''} : deux fermetés ou fermeté non publiée.` : ''}`.trim() })
    const essais = items.map((x) => nb(x.p, 'essai_nuits')).filter((n): n is number => n !== null)
    if (essais.length) faq.push({ q: `Peut-on essayer un ${un} chez soi ?`, r: `${essais.length} modèle${essais.length > 1 ? 's' : ''} sur ${items.length} ${essais.length > 1 ? 'ont' : 'a'} un essai à domicile publié, ${Math.min(...essais) === Math.max(...essais) ? `${essais[0]} nuits` : `de ${Math.min(...essais)} à ${Math.max(...essais)} nuits`}. Lisez ce qu’il couvre : remboursement, ou seulement échange.${essais.length < items.length ? ' Pour les autres, les conditions sont à lire chez le marchand.' : ''}` })
    return faq
  },
  Mascotte: ({ pose, className }) => <Dodo pose={pose} className={className} />,
  MascotteDessin: ({ pose, palette }) => DodoDessin({ pose, palette }),
  // Titres en Fraunces, texte en Nunito Sans, comme le site (fichiers WOFF statiques de Fontsource, licence OFL).
  policesImage: {
    titre: 'Fraunces',
    texte: 'Nunito Sans',
    fichiers: [
      { name: 'Fraunces', file: 'fraunces-latin-600-normal.woff', weight: 600 },
      { name: 'Fraunces', file: 'fraunces-latin-700-normal.woff', weight: 700 },
      { name: 'Nunito Sans', file: 'nunito-sans-latin-500-normal.woff', weight: 500 },
      { name: 'Nunito Sans', file: 'nunito-sans-latin-700-normal.woff', weight: 700 },
      { name: 'Nunito Sans', file: 'nunito-sans-latin-800-normal.woff', weight: 800 },
    ],
  },
  poseFacette: (slug) => (/bebe|enfant|berceau/.test(slug) ? 'berceau' : 'loupe'),
}
