/**
 * /alerte?etat=… — retour des liens des e-mails d'alerte (confirmation, arrêt). noindex, hors plan du site.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { niche } from '@/niche.config'
import { estNl, fx } from '@/lib/i18n/langue'

export const metadata: Metadata = { title: { absolute: `${fx('Votre alerte', 'Uw prijsalarm')} | ${niche.siteName}` }, robots: { index: false, follow: false } }

const ETATS_FR: Record<string, { titre: string; texte: string }> = {
  confirmee: { titre: 'Alerte activée', texte: 'C’est confirmé. Vous recevrez un e-mail seulement quand la condition demandée sera remplie. Chaque e-mail porte un lien pour arrêter l’alerte.' },
  comparatif: { titre: 'Comparatif envoyé', texte: 'C’est parti : le comparatif arrive dans votre boîte d’ici quelques minutes. Vous n’êtes inscrit à rien et votre adresse a déjà été effacée de notre liste d’alertes.' },
  fiche: { titre: 'Fiche récap envoyée', texte: 'C’est parti : la fiche récap en PDF arrive dans votre boîte d’ici quelques minutes. Vous n’êtes inscrit à rien et votre adresse a déjà été effacée de notre liste.' },
  erreur: { titre: 'Envoi en échec', texte: 'Votre demande est confirmée, mais l’e-mail n’est pas parti. Réessayez depuis le classement dans quelques minutes.' },
  deja: { titre: 'Alerte déjà active', texte: 'Cette alerte était déjà confirmée : rien à faire de plus.' },
  arretee: { titre: 'Alerte arrêtée', texte: 'C’est fait : vous ne recevrez plus rien pour cette alerte, et votre adresse a été effacée de notre liste d’alertes.' },
  invalide: { titre: 'Lien périmé', texte: 'Ce lien ne correspond à aucune alerte en cours. Une demande non confirmée est effacée au bout de 7 jours : vous pouvez en refaire une depuis la fiche du produit.' },
}

const ETATS_NL: Record<string, { titre: string; texte: string }> = {
  confirmee: { titre: 'Alarm geactiveerd', texte: 'Het is bevestigd. U krijgt pas een e-mail als de gevraagde voorwaarde vervuld is. Elke e-mail bevat een link om het alarm te stoppen.' },
  erreur: { titre: 'Verzenden mislukt', texte: 'Uw aanvraag is bevestigd, maar de e-mail is niet vertrokken. Probeer het over enkele minuten opnieuw.' },
  deja: { titre: 'Alarm al actief', texte: 'Dit alarm was al bevestigd: u hoeft niets meer te doen.' },
  arretee: { titre: 'Alarm gestopt', texte: 'Klaar: u krijgt niets meer voor dit alarm, en uw adres is uit onze lijst gewist.' },
  invalide: { titre: 'Verlopen link', texte: 'Deze link hoort bij geen enkel lopend alarm. Een onbevestigde aanvraag wordt na 7 dagen gewist: u kunt een nieuwe maken vanaf de fiche van het toestel.' },
}

export default async function AlertePage({ searchParams }: { searchParams: Promise<{ etat?: string }> }) {
  const { etat } = await searchParams
  const ETATS = estNl() ? ETATS_NL : ETATS_FR
  const e = ETATS[etat ?? ''] ?? ETATS.invalide
  return (
    <main id="main-content" className="v2">
      <div className="wrap alerte-retour">
        <h1 className="h-xl">{e.titre}</h1>
        <p>{e.texte}</p>
        <p>
          <Link href="/">{fx('Retour à l’accueil', 'Terug naar de startpagina')}</Link>
        </p>
      </div>
    </main>
  )
}
