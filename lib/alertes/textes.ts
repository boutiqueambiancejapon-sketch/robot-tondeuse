/**
 * lib/alertes/textes.ts — textes des e-mails d'alerte, écrits une fois pour tous les sites : seuls le nom du site,
 * le mot du produit et les liens changent (niches/<site>/email.ts). HTML simple, sans image ni couleur en dur
 * (le lecteur d'e-mails garde ses couleurs), et une version texte. Fonctions pures.
 */
import type { EmailSite } from '@/niches/types'

export type Email = { sujet: string; html: string; texte: string }

const eur = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(n)} €`
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** « à la Fnac », « chez Amazon » : le marchand dans la phrase. */
const chez = (m: string) => (m === 'Fnac' ? 'à la Fnac' : `chez ${m}`)
const jourFr = (iso: string) => iso.slice(0, 10).split('-').reverse().join('/')

function corps(e: EmailSite, paragraphes: string[], bouton: { texte: string; url: string } | null, pied: string[]): { html: string; texte: string } {
  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;max-width:560px">',
    ...paragraphes.map((p) => `<p>${esc(p)}</p>`),
    bouton ? `<p><a href="${esc(bouton.url)}" style="font-weight:bold">${esc(bouton.texte)}</a></p>` : '',
    '<hr>',
    ...pied.map((p) => `<p style="font-size:13px">${p}</p>`),
    `<p style="font-size:13px">${esc(e.expediteur)}</p>`,
    '</div>',
  ].join('\n')
  const texte = [...paragraphes, bouton ? `${bouton.texte} : ${bouton.url}` : '', '--', ...pied.map((p) => p.replace(/<[^>]+>/g, '')), e.expediteur].filter(Boolean).join('\n\n')
  return { html, texte }
}

const lienStop = (url: string) => `Pour arrêter cette alerte : <a href="${esc(url)}">${esc(url)}</a>`

/** Demande de confirmation (double confirmation) : rien ne part tant que le lien n'est pas ouvert. */
export function emailConfirmation(e: EmailSite, quoi: string, urlConfirmer: string, urlStop?: string): Email {
  const { html, texte } = corps(
    e,
    [`Bonjour,`, `Vous avez demandé sur ${e.expediteur} : ${quoi}.`, `Pour l’activer, ouvrez le lien ci-dessous. Sans clic de votre part, la demande est effacée dans 7 jours et vous ne recevrez rien.`],
    { texte: 'Confirmer ma demande', url: urlConfirmer },
    [`Vous n’avez rien demandé ? Ignorez cet e-mail.`, ...(urlStop ? [`Votre adresse sert seulement à cette alerte. ${lienStop(urlStop)}`] : [])],
  )
  return { sujet: `Confirmez votre demande sur ${e.expediteur}`, html, texte }
}

/** Phrase de la demande, réutilisée dans la confirmation et sur la page de retour. */
export function quoiAlertePrix(nom: string, choix: string | null, seuil: number): string {
  return choix === 'actuel' ? `être prévenu quand le prix du ${nom} descend sous ${eur(seuil)}` : `être prévenu quand le prix du ${nom} atteint ${eur(seuil)} ou moins`
}

export function quoiOffresFlash(rubrique: string): string {
  return `recevoir les baisses d’au moins 15 % sur ${rubrique}, et les offres des grandes promotions (Black Friday, soldes, French Days, Prime Day)`
}

/** Alerte prix : envoyée une seule fois, puis l'alerte s'arrête. */
export function emailAlertePrix(e: EmailSite, p: { nom: string; prix: number; marchand: string; date: string; seuil: number; urlOffre: string; urlFiche: string; urlStop: string }): Email {
  const { html, texte } = corps(
    e,
    [
      `Bonjour,`,
      `Le ${p.nom} est à ${eur(p.prix)} ${chez(p.marchand)}, prix relevé le ${jourFr(p.date)}. Votre seuil était de ${eur(p.seuil)}.`,
      `Les prix changent souvent : vérifiez le montant affiché chez le marchand avant de payer.`,
      `Sa fiche, avec sa note et ses autres prix : ${p.urlFiche}`,
    ],
    { texte: `Voir l’offre ${chez(p.marchand)}`, url: p.urlOffre },
    [`Cette alerte ne part qu’une fois : elle est maintenant arrêtée. Le lien vers le marchand est un lien partenaire : le site touche une commission si vous achetez, sans changer votre prix.`, lienStop(p.urlStop)],
  )
  return { sujet: `${p.nom} : ${eur(p.prix)}, sous votre seuil`, html, texte }
}

/** Offres flash : liste des baisses du jour sur une rubrique. */
export function emailOffresFlash(
  e: EmailSite,
  p: { rubrique: string; evenement: string | null; offres: { nom: string; prix: number; reference: number; marchand: string; date: string; url: string }[]; urlStop: string },
): Email {
  const lignes = p.offres.map((o) => `${o.nom} : ${eur(o.prix)} ${chez(o.marchand)} le ${jourFr(o.date)}, contre ${eur(o.reference)} au plus haut des 30 derniers jours (−${Math.round((1 - o.prix / o.reference) * 100)} %). ${o.url}`)
  const intro = p.evenement ? `Pendant ${p.evenement}, voici les baisses relevées sur ${p.rubrique} :` : `Voici les baisses d’au moins 15 % relevées sur ${p.rubrique} :`
  const { html, texte } = corps(e, [`Bonjour,`, intro, ...lignes, `Les prix changent souvent : vérifiez le montant affiché chez le marchand avant de payer.`], null, [
    `Les liens vers les marchands sont des liens partenaires : le site touche une commission si vous achetez, sans changer votre prix.`,
    lienStop(p.urlStop),
  ])
  const n = p.offres.length
  return { sujet: n === 1 ? `${p.offres[0].nom} : −${Math.round((1 - p.offres[0].prix / p.offres[0].reference) * 100)} %` : `${n} baisses de prix sur ${p.rubrique}`, html, texte }
}

export function quoiComparatif(rubrique: string): string {
  return `recevoir une seule fois le comparatif de ${rubrique} (notes, prix du jour et liens), sans abonnement`
}

/** Comparatif par e-mail : envoyé une fois, juste après la confirmation ; rien d'autre ne suit. */
export function emailComparatif(
  e: EmailSite,
  p: { rubrique: string; modeles: { nom: string; note: number; prix: number; marchand: string; date: string; urlOffre: string; urlFiche: string }[]; urlClassement: string },
): Email {
  const note = (n: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(n)
  const lignes = p.modeles.map((m, i) => `${i + 1}. ${m.nom} : note ${note(m.note)}/10, ${eur(m.prix)} ${chez(m.marchand)} le ${jourFr(m.date)}. Offre : ${m.urlOffre} · Fiche : ${m.urlFiche}`)
  const { html, texte } = corps(
    e,
    [
      `Bonjour,`,
      `Voici le comparatif demandé : ${p.rubrique}, rangés par note sur 10 (barème public du site), avec le meilleur prix relevé.`,
      ...lignes,
      `Les prix changent souvent : vérifiez le montant affiché chez le marchand avant de payer. Le classement complet, mis à jour chaque jour : ${p.urlClassement}`,
    ],
    null,
    [`Cet e-mail ne part qu’une fois : vous n’êtes inscrit à rien. Les liens « Offre » sont des liens partenaires : le site touche une commission si vous achetez, sans changer votre prix.`],
  )
  return { sujet: `Votre comparatif : ${p.modeles.length} ${e.produits} notés par ${e.expediteur}`, html, texte }
}

export function quoiFicheGuide(titre: string): string {
  return `recevoir une seule fois la fiche récap du guide « ${titre} » en PDF, sans abonnement`
}

/** Fiche récap d'un guide : PDF joint, envoyé une fois juste après la confirmation ; l'adresse est effacée ensuite. */
export function emailFicheGuide(e: EmailSite, p: { titre: string; urlGuide: string; fichier: string }): Email {
  const { html, texte } = corps(
    e,
    [`Bonjour,`, `Voici la fiche récap du guide « ${p.titre} », en pièce jointe (${p.fichier}). Elle reprend l’essentiel du guide, une case à cocher par étape et les questions fréquentes : à imprimer ou à garder sur votre téléphone.`, `Le guide complet, avec les modèles et leur prix du jour : ${p.urlGuide}`],
    null,
    [`Cet e-mail ne part qu’une fois : vous n’êtes inscrit à rien et votre adresse est effacée après l’envoi.`],
  )
  return { sujet: `Votre fiche récap : ${p.titre}`, html, texte }
}
