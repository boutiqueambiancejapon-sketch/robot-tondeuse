/**
 * lib/alertes/textes.ts — e-mails d'alerte, écrits une fois pour tous les sites : seuls le nom du site, le mot du
 * produit, les liens et l'habillage changent (niches/<site>/email.ts). Fonctions pures.
 * Mise en page du 11/12/2026 (retour du propriétaire) : bandeau aux couleurs du site avec son logo, carte produit
 * (photo, prix en grand, ancien prix barré et daté s'il a baissé), bouton « Voir l'offre … », pied discret avec un lien
 * d'arrêt en mots (jamais d'adresse brute). Tableaux et styles en ligne pour iPhone Mail et Gmail ; version texte gardée.
 * La mention « lien partenaire » n'apparaît que si le marchand a un lien partenaire actif (niches/<site>/partenaires.ts).
 */
import { euros } from '@/lib/ga/format'
import type { EmailSite, HabillageEmail } from '@/niches/types'
import { estNl, fx } from '@/lib/i18n/langue'

export type Email = { sujet: string; html: string; texte: string }
/** Réglages e-mail du site, avec son adresse publique (logo et lien du bandeau) quand l'appelant la connaît. */
export type SiteEmail = EmailSite & { url?: string }

/** Prix à la française : « 742,90 € », « 1 290 € » (espace insécable devant €). */
export const eur = (n: number) => euros(n).replace(/ €$/, ' €')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** « à la Fnac », « chez Amazon » : le marchand dans la phrase. */
const chez = (m: string) => (estNl() ? `bij ${m}` : m === 'Fnac' ? 'à la Fnac' : `chez ${m}`)
const jourFr = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')
const baissePct = (prix: number, avant: number) => Math.round((1 - prix / avant) * 100)

/** Habillage neutre des sites sans couleurs déclarées. */
export const HABILLAGE_NEUTRE: HabillageEmail = {
  bandeau: '#1F2937',
  bandeauTexte: '#FFFFFF',
  fond: '#F3F4F6',
  carte: '#FFFFFF',
  texte: '#111827',
  doux: '#4B5563',
  ligne: '#E5E7EB',
  bouton: '#1F2937',
  boutonTexte: '#FFFFFF',
  baisse: '#047857',
  titre: 'Arial, Helvetica, sans-serif',
}
const CORPS = 'Arial, Helvetica, sans-serif'
const h = (e: SiteEmail) => e.habillage ?? HABILLAGE_NEUTRE

/** Produit montré dans la carte : photo (adresse complète), prix du jour, ancien prix daté s'il a baissé. */
export type CarteEmail = { nom: string; photo?: string | null; prix: number; marchand: string; date: string; avant?: { prix: number; date: string } | null; seuil?: number | null; legende?: string }

function carteHtml(c: HabillageEmail, p: CarteEmail): string {
  const baisse = p.avant && p.avant.prix > p.prix ? p.avant : null
  return [
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${c.ligne};border-radius:12px;border-collapse:separate">`,
    p.photo
      ? `<tr><td align="center" style="padding:20px 16px 4px;background:#FFFFFF;border-radius:12px 12px 0 0"><img src="${esc(p.photo)}" width="200" alt="${esc(p.nom)}" style="display:block;width:200px;max-width:100%;height:auto;border:0;outline:none"></td></tr>`
      : '',
    `<tr><td align="center" style="padding:16px 16px 20px;font-family:${CORPS};color:${c.texte}">`,
    `<div style="font-family:${c.titre};font-size:18px;line-height:1.3;font-weight:bold;margin:0 0 10px">${esc(p.nom)}</div>`,
    `<div style="font-size:36px;line-height:1.1;font-weight:bold;margin:0">${esc(eur(p.prix))}</div>`,
    baisse
      ? `<div style="font-size:15px;line-height:1.4;margin:8px 0 0;color:${c.doux}"><s>${esc(eur(baisse.prix))}</s> ${fx('le', 'op')} ${jourFr(baisse.date)} <span style="display:inline-block;background:${c.baisse};color:#FFFFFF;font-weight:bold;border-radius:999px;padding:2px 10px;margin-left:4px">−${baissePct(p.prix, baisse.prix)}&nbsp;%</span></div>`
      : '',
    `<div style="font-size:14px;line-height:1.4;margin:8px 0 0;color:${c.doux}">${esc(p.legende ?? `${chez(p.marchand)}, ${fx('prix relevé le', 'prijs gecontroleerd op')} ${jourFr(p.date)}`)}</div>`,
    p.seuil != null ? `<div style="font-size:14px;line-height:1.4;margin:4px 0 0;color:${c.doux}">${fx('Votre seuil : ', 'Uw drempel: ')}${esc(eur(p.seuil))}</div>` : '',
    '</td></tr></table>',
  ].join('\n')
}

function boutonHtml(c: HabillageEmail, b: { texte: string; url: string }): string {
  return [
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:24px auto 8px"><tr>',
    `<td align="center" style="background:${c.bouton};border-radius:999px"><a href="${esc(b.url)}" style="display:inline-block;padding:14px 30px;font-family:${CORPS};font-size:16px;font-weight:bold;line-height:1.2;color:${c.boutonTexte};text-decoration:none;border-radius:999px">${esc(b.texte)}</a></td>`,
    '</tr></table>',
  ].join('\n')
}

type Bloc = {
  titre: string
  intro?: string[]
  carte?: CarteEmail
  bouton?: { texte: string; url: string }
  lien?: { texte: string; url: string }
  apres?: string[]
  liste?: { html: string; texte: string }[]
}

/**
 * Coquille commune : préentête caché, bandeau (logo + nom du site), carte blanche, pied discret.
 * `pied` : phrases en texte ; `stop` : lien d'arrêt en mots. Renvoie le HTML et la version texte.
 */
function rendu(e: SiteEmail, sujet: string, preentete: string, b: Bloc, pied: string[], stop?: { texte: string; url: string }): Email {
  const c = h(e)
  const p = (t: string, style = '') => `<p style="margin:0 0 14px;font-family:${CORPS};font-size:16px;line-height:1.55;color:${c.texte};${style}">${esc(t)}</p>`
  const logo = e.url
    ? `<a href="${esc(e.url)}" style="text-decoration:none;color:${c.bandeauTexte}"><img src="${esc(`${e.url}/apple-icon`)}" width="36" height="36" alt="" style="display:inline-block;vertical-align:middle;border:0;border-radius:9px"><span style="display:inline-block;vertical-align:middle;margin-left:10px;font-family:${c.titre};font-size:18px;font-weight:bold;color:${c.bandeauTexte}">${esc(e.expediteur)}</span></a>`
    : `<span style="font-family:${c.titre};font-size:18px;font-weight:bold;color:${c.bandeauTexte}">${esc(e.expediteur)}</span>`
  const html = [
    '<!doctype html>',
    `<html lang="${estNl() ? 'nl' : 'fr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">`,
    `<title>${esc(sujet)}</title></head>`,
    `<body style="margin:0;padding:0;background:${c.fond};-webkit-text-size-adjust:100%">`,
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${c.fond}">${esc(preentete)}</div>`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${c.fond}"><tr><td align="center" style="padding:24px 12px">`,
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%">',
    `<tr><td style="background:${c.bandeau};border-radius:14px 14px 0 0;padding:14px 20px">${logo}</td></tr>`,
    `<tr><td style="background:${c.carte};border-radius:0 0 14px 14px;padding:28px 22px 24px">`,
    `<h1 style="margin:0 0 14px;font-family:${c.titre};font-size:23px;line-height:1.25;font-weight:bold;color:${c.texte}">${esc(b.titre)}</h1>`,
    ...(b.intro ?? []).map((t) => p(t)),
    b.carte ? carteHtml(c, b.carte) : '',
    ...(b.liste ?? []).map((l) => l.html),
    b.bouton ? boutonHtml(c, b.bouton) : '',
    b.lien ? `<p style="margin:6px 0 18px;text-align:center;font-family:${CORPS};font-size:15px"><a href="${esc(b.lien.url)}" style="color:${c.texte}">${esc(b.lien.texte)}</a></p>` : '',
    ...(b.apres ?? []).map((t) => p(t, `font-size:14px;color:${c.doux}`)),
    '</td></tr>',
    `<tr><td align="center" style="padding:18px 16px 8px;font-family:${CORPS};font-size:12px;line-height:1.5;color:${c.doux}">`,
    ...pied.map((t) => `<p style="margin:0 0 8px">${esc(t)}</p>`),
    stop ? `<p style="margin:0 0 8px"><a href="${esc(stop.url)}" style="color:${c.doux};text-decoration:underline">${esc(stop.texte)}</a></p>` : '',
    `<p style="margin:0">${e.url ? `<a href="${esc(e.url)}" style="color:${c.doux};text-decoration:none">${esc(e.expediteur)}</a>` : esc(e.expediteur)}</p>`,
    '</td></tr></table>',
    '</td></tr></table>',
    '</body></html>',
  ]
    .filter(Boolean)
    .join('\n')

  const carteTxt = b.carte
    ? [
        b.carte.nom,
        `${eur(b.carte.prix)} ${b.carte.legende ?? `${chez(b.carte.marchand)}, ${fx('prix relevé le', 'prijs gecontroleerd op')} ${jourFr(b.carte.date)}`}`,
        b.carte.avant && b.carte.avant.prix > b.carte.prix ? `${fx('Avant : ', 'Voordien: ')}${eur(b.carte.avant.prix)} ${fx('le', 'op')} ${jourFr(b.carte.avant.date)} (−${baissePct(b.carte.prix, b.carte.avant.prix)} %)` : '',
        b.carte.seuil != null ? `${fx('Votre seuil : ', 'Uw drempel: ')}${eur(b.carte.seuil)}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : ''
  const texte = [
    b.titre,
    ...(b.intro ?? []),
    carteTxt,
    ...(b.liste ?? []).map((l) => l.texte),
    b.bouton ? `${b.bouton.texte}${fx(' : ', ': ')}${b.bouton.url}` : '',
    b.lien ? `${b.lien.texte}${fx(' : ', ': ')}${b.lien.url}` : '',
    ...(b.apres ?? []),
    '--',
    ...pied,
    stop ? `${stop.texte}${fx(' : ', ': ')}${stop.url}` : '',
    e.url ? `${e.expediteur} · ${e.url}` : e.expediteur,
  ]
    .filter(Boolean)
    .join('\n\n')
  return { sujet, html, texte }
}

const verifier = () => fx('Les prix changent souvent : vérifiez le montant affiché chez le marchand avant de payer.', 'Prijzen veranderen vaak: controleer het bedrag bij de winkel voor u betaalt.')
const mentionPartenaire = (marchands: string[]) =>
  marchands.length
    ? fx(
        `Lien partenaire ${marchands.map(chez).join(' et ')} : si vous achetez, le site touche une commission, sans surcoût pour vous.`,
        `Partnerlink ${marchands.map(chez).join(' en ')}: koopt u iets, dan krijgt de site een commissie, zonder meerkost voor u.`,
      )
    : null

/** Demande de confirmation (double confirmation) : rien ne part tant que le lien n'est pas ouvert. `produit` : carte de l'alerte prix. */
export function emailConfirmation(e: SiteEmail, quoi: string, urlConfirmer: string, urlStop?: string, produit?: CarteEmail): Email {
  const alerte = Boolean(produit)
  if (estNl())
    return rendu(
      e,
      `Bevestig uw ${alerte ? 'prijsalarm' : 'aanvraag'} op ${e.expediteur}`,
      produit ? `Eén klik en u hoort het zodra de ${produit.nom} onder ${eur(produit.seuil ?? produit.prix)} zakt.` : 'Eén klik om uw aanvraag te activeren.',
      {
        titre: alerte ? 'Bevestig uw prijsalarm' : 'Bevestig uw aanvraag',
        intro: [alerte && produit?.seuil != null ? `We mailen u één keer, zodra de prijs onder ${eur(produit.seuil)} zakt.` : `U vroeg op ${e.expediteur}: ${quoi}.`],
        carte: produit,
        bouton: { texte: alerte ? 'Mijn alarm bevestigen' : 'Mijn aanvraag bevestigen', url: urlConfirmer },
        apres: ['Klikt u niet, dan wissen we de aanvraag na 7 dagen en krijgt u niets.'],
      },
      ['Niets gevraagd? Negeer deze e-mail dan.', ...(urlStop ? ['Uw adres dient alleen voor dit alarm.'] : [])],
      urlStop ? { texte: 'Dit alarm annuleren', url: urlStop } : undefined,
    )
  return rendu(
    e,
    `Confirmez votre ${alerte ? 'alerte prix' : 'demande'} sur ${e.expediteur}`,
    produit ? `Un clic pour être prévenu quand le ${produit.nom} passe sous ${eur(produit.seuil ?? produit.prix)}.` : 'Un clic pour activer votre demande.',
    {
      titre: alerte ? 'Confirmez votre alerte prix' : 'Confirmez votre demande',
      intro: [alerte && produit?.seuil != null ? `Nous vous écrirons une seule fois, dès que son prix passe sous ${eur(produit.seuil)}.` : `Vous avez demandé sur ${e.expediteur} : ${quoi}.`],
      carte: produit,
      bouton: { texte: alerte ? 'Confirmer mon alerte' : 'Confirmer ma demande', url: urlConfirmer },
      apres: ['Sans clic de votre part, la demande est effacée dans 7 jours et vous ne recevrez rien.'],
    },
    ['Vous n’avez rien demandé ? Ignorez cet e-mail.', ...(urlStop ? ['Votre adresse sert seulement à cette alerte.'] : [])],
    urlStop ? { texte: 'Annuler cette alerte', url: urlStop } : undefined,
  )
}

/** Phrase de la demande, réutilisée dans la confirmation et sur la page de retour. */
export function quoiAlertePrix(nom: string, choix: string | null, seuil: number): string {
  if (estNl()) return choix === 'actuel' ? `verwittigd worden als de prijs van de ${nom} onder ${eur(seuil)} zakt` : `verwittigd worden als de prijs van de ${nom} ${eur(seuil)} of minder bereikt`
  return choix === 'actuel' ? `être prévenu quand le prix du ${nom} descend sous ${eur(seuil)}` : `être prévenu quand le prix du ${nom} atteint ${eur(seuil)} ou moins`
}

export function quoiOffresFlash(rubrique: string): string {
  return `recevoir les baisses d’au moins 15 % sur ${rubrique}, et les offres des grandes promotions (Black Friday, soldes, French Days, Prime Day)`
}

/** Alerte prix : envoyée une seule fois, puis l'alerte s'arrête. `partenaire` : le marchand a un lien partenaire actif. */
export function emailAlertePrix(
  e: SiteEmail,
  p: {
    nom: string
    prix: number
    marchand: string
    date: string
    seuil: number
    urlOffre: string
    urlFiche: string
    urlStop: string
    photo?: string | null
    avant?: { prix: number; date: string } | null
    partenaire?: boolean
  },
): Email {
  const baisse = p.avant && p.avant.prix > p.prix
  const nl = estNl()
  return rendu(
    e,
    nl ? `${p.nom}: ${eur(p.prix)}, onder uw drempel` : `${p.nom} : ${eur(p.prix)}, sous votre seuil`,
    baisse
      ? nl
        ? `Hij kostte ${eur(p.avant!.prix)} op ${jourFr(p.avant!.date)}.`
        : `Il était à ${eur(p.avant!.prix)} le ${jourFr(p.avant!.date)}.`
      : nl
        ? `Uw drempel was ${eur(p.seuil)}.`
        : `Votre seuil était de ${eur(p.seuil)}.`,
    {
      titre: nl ? 'De prijs zakte onder uw drempel' : 'Le prix est passé sous votre seuil',
      carte: { nom: p.nom, photo: p.photo, prix: p.prix, marchand: p.marchand, date: p.date, avant: p.avant, seuil: p.seuil },
      bouton: { texte: nl ? `Bekijk het aanbod ${chez(p.marchand)}` : `Voir l’offre ${chez(p.marchand)}`, url: p.urlOffre },
      lien: { texte: nl ? 'De fiche: andere prijzen en kenmerken' : 'Sa fiche : autres prix et caractéristiques', url: p.urlFiche },
      apres: [verifier(), ...(p.partenaire ? [mentionPartenaire([p.marchand]) as string] : [])],
    },
    [nl ? 'Dit alarm vertrekt maar één keer: het is nu gestopt.' : 'Cette alerte ne part qu’une fois : elle est maintenant arrêtée.'],
    { texte: nl ? 'Geen e-mails meer voor dit alarm' : 'Ne plus recevoir d’e-mail pour cette alerte', url: p.urlStop },
  )
}

/** Offres flash : liste des baisses du jour sur une rubrique. */
export function emailOffresFlash(
  e: SiteEmail,
  p: { rubrique: string; evenement: string | null; offres: { nom: string; prix: number; reference: number; marchand: string; date: string; url: string; partenaire?: boolean }[]; urlStop: string },
): Email {
  const c = h(e)
  const liste = p.offres.map((o) => {
    const pct = baissePct(o.prix, o.reference)
    return {
      html: `<p style="margin:0 0 12px;padding:12px 14px;border:1px solid ${c.ligne};border-radius:10px;font-family:${CORPS};font-size:15px;line-height:1.5;color:${c.texte}"><a href="${esc(o.url)}" style="color:${c.texte};font-weight:bold">${esc(o.nom)}</a><br><span style="font-size:20px;font-weight:bold">${esc(eur(o.prix))}</span> <span style="color:${c.doux}"><s>${esc(eur(o.reference))}</s></span> <span style="display:inline-block;background:${c.baisse};color:#FFFFFF;font-weight:bold;border-radius:999px;padding:1px 9px">−${pct}&nbsp;%</span><br><span style="font-size:13px;color:${c.doux}">${esc(`${chez(o.marchand)} le ${jourFr(o.date)}, contre le plus haut des 30 derniers jours`)}</span></p>`,
      texte: `${o.nom} : ${eur(o.prix)} ${chez(o.marchand)} le ${jourFr(o.date)}, contre ${eur(o.reference)} au plus haut des 30 derniers jours (−${pct} %). ${o.url}`,
    }
  })
  const intro = p.evenement ? `Pendant ${p.evenement}, voici les baisses relevées sur ${p.rubrique} :` : `Voici les baisses d’au moins 15 % relevées sur ${p.rubrique} :`
  const parts = [...new Set(p.offres.filter((o) => o.partenaire).map((o) => o.marchand))]
  const n = p.offres.length
  const sujet = n === 1 ? `${p.offres[0].nom} : −${baissePct(p.offres[0].prix, p.offres[0].reference)} %` : `${n} baisses de prix sur ${p.rubrique}`
  const mention = mentionPartenaire(parts)
  return rendu(
    e,
    sujet,
    intro,
    { titre: n === 1 ? 'Une baisse de prix' : `${n} baisses de prix`, intro: [intro], liste, apres: [verifier(), ...(mention ? [mention] : [])] },
    ['Vous recevez cet e-mail parce que vous suivez les baisses de prix.'],
    {
      texte: 'Ne plus recevoir ces e-mails',
      url: p.urlStop,
    },
  )
}

export function quoiComparatif(rubrique: string): string {
  return `recevoir une seule fois le comparatif de ${rubrique} (notes, prix du jour et liens), sans abonnement`
}

/** Comparatif par e-mail : envoyé une fois, juste après la confirmation ; rien d'autre ne suit. */
export function emailComparatif(
  e: SiteEmail,
  p: { rubrique: string; modeles: { nom: string; note: number; prix: number; marchand: string; date: string; urlOffre: string; urlFiche: string; partenaire?: boolean }[]; urlClassement: string },
): Email {
  const c = h(e)
  const note = (n: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(n)
  const liste = p.modeles.map((m, i) => ({
    html: `<p style="margin:0 0 12px;padding:12px 14px;border:1px solid ${c.ligne};border-radius:10px;font-family:${CORPS};font-size:15px;line-height:1.5;color:${c.texte}"><b>${i + 1}. <a href="${esc(m.urlFiche)}" style="color:${c.texte}">${esc(m.nom)}</a></b> · note ${note(m.note)}/10<br><span style="font-size:20px;font-weight:bold">${esc(eur(m.prix))}</span> <span style="font-size:13px;color:${c.doux}">${esc(`${chez(m.marchand)} le ${jourFr(m.date)}`)}</span> · <a href="${esc(m.urlOffre)}" style="color:${c.texte}">Voir l’offre</a></p>`,
    texte: `${i + 1}. ${m.nom} : note ${note(m.note)}/10, ${eur(m.prix)} ${chez(m.marchand)} le ${jourFr(m.date)}. Offre : ${m.urlOffre} · Fiche : ${m.urlFiche}`,
  }))
  const mention = mentionPartenaire([...new Set(p.modeles.filter((m) => m.partenaire).map((m) => m.marchand))])
  return rendu(
    e,
    `Votre comparatif : ${p.modeles.length} ${e.produits} notés par ${e.expediteur}`,
    `${p.rubrique}, rangés par note sur 10.`,
    {
      titre: 'Votre comparatif',
      intro: [`Voici le comparatif demandé : ${p.rubrique}, rangés par note sur 10 (barème public du site), avec le meilleur prix relevé.`],
      liste,
      bouton: { texte: 'Voir le classement complet', url: p.urlClassement },
      apres: [`${verifier()} Le classement est mis à jour chaque jour.`, ...(mention ? [mention] : [])],
    },
    ['Cet e-mail ne part qu’une fois : vous n’êtes inscrit à rien.'],
  )
}

export function quoiFicheGuide(titre: string): string {
  return `recevoir une seule fois la fiche récap du guide « ${titre} » en PDF, sans abonnement`
}

/** Fiche récap d'un guide : PDF joint, envoyé une fois juste après la confirmation ; l'adresse est effacée ensuite. */
export function emailFicheGuide(e: SiteEmail, p: { titre: string; urlGuide: string; fichier: string }): Email {
  return rendu(
    e,
    `Votre fiche récap : ${p.titre}`,
    'La fiche est en pièce jointe.',
    {
      titre: 'Votre fiche récap',
      intro: [
        `Voici la fiche récap du guide « ${p.titre} », en pièce jointe (${p.fichier}). Elle reprend l’essentiel du guide, une case à cocher par étape et les questions fréquentes : à imprimer ou à garder sur votre téléphone.`,
      ],
      bouton: { texte: 'Lire le guide complet', url: p.urlGuide },
    },
    ['Cet e-mail ne part qu’une fois : vous n’êtes inscrit à rien et votre adresse est effacée après l’envoi.'],
  )
}
