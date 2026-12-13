/**
 * /confidentialite — Politique de confidentialité.
 * Mise à jour le 14/11/2026 (lot 2, G3) : lettre du jardin (Brevo), comptage sans cookie, journaux.
 * Mise à jour le 06/12/2026 : lettre propre au site (niches/<site>/email.ts), alertes prix, baisses de prix et comparatif par e-mail.
 * Mise à jour le 21/11/2026 : tableau de bord (base qrt, code visiteur du jour, pays, gestes comptés, durées).
 * Responsable : Mathias Cetani (donné par le propriétaire le 15/11/2026).
 * E-mail : ne poser bonjour@quel-robot-tondeuse.com que lorsque la réception est confirmée.
 * noindex : page légale, pas de SEO.
 */

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { niche } from "@/niche.config";
import { siteActif } from "@/niches";
import { alertesOuvertes } from "@/lib/server/alertes/envoi";
import { PageTitle } from "@/components/v2/PageTitle";
import { permanentRedirect } from "next/navigation";
import { estNl } from "@/lib/i18n/langue";

export const metadata: Metadata = {
  title: { absolute: `Politique de confidentialité | ${niche.siteName}` },
  description: `Politique de confidentialité du site ${niche.siteName}.`,
  robots: { index: false, follow: false },
};

function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section>
      <h2>{titre}</h2>
      {children}
    </section>
  );
}

export default function ConfidentialitePage() {
  if (estNl()) permanentRedirect("/privacybeleid");
  const e = siteActif.email;
  return (
    <main id="main-content" className="v2">
      <div className="wrap lst legal">
        <PageTitle
          title="Politique de confidentialité"
          meta="Mise à jour le 6 décembre 2026."
          crumbs={[
            { href: "/", label: "Accueil" },
            { label: "Confidentialité" },
          ]}
        />
        <div className="prose">
          <Bloc titre="Responsable du traitement">
            <p>
              Nom : Mathias Cetani
              <br />
              E-mail : adresse dédiée en cours de création
              <br />
              Site : {niche.siteName}, https://{niche.domain}
            </p>
          </Bloc>

          {e.lettre ? (
            <Bloc
              titre={`${e.lettre.charAt(0).toUpperCase()}${e.lettre.slice(1)}`}
            >
              <p>
                Si vous vous inscrivez à {e.lettre}, nous enregistrons votre
                adresse e-mail, la date de l’inscription et la page où vous
                l’avez faite. Rien d’autre : ni nom, ni adresse postale.
              </p>
              <ul>
                <li>
                  Base légale : votre consentement, donné en cochant la case du
                  formulaire (elle n’est jamais cochée d’avance).
                </li>
                <li>
                  Usage : vous envoyer {e.lettre}, {e.rythme}, et les e-mails de
                  bienvenue qui suivent l’inscription. L’adresse n’est ni vendue
                  ni prêtée.
                </li>
                <li>
                  Prestataire : Brevo (Sendinblue SAS, société française), qui
                  stocke la liste et envoie les e-mails. Brevo héberge ces
                  données dans l’Union européenne.
                </li>
                <li>
                  Désinscription : un lien en bas de chaque e-mail, ou une
                  demande à l’adresse ci-dessus. Votre adresse est alors retirée
                  de la liste.
                </li>
                <li>
                  Durée : tant que vous restez inscrit. Sans ouverture d’aucun
                  e-mail pendant 3 ans, l’adresse est supprimée.
                </li>
              </ul>
            </Bloc>
          ) : null}

          {alertesOuvertes() ? (
            <Bloc titre="Alertes prix, baisses de prix et comparatif par e-mail">
              <p>
                Si vous créez une alerte (prix d’un {e.produit}, ou baisses de
                prix sur les {e.produits} notés) ou demandez le comparatif par
                e-mail, nous enregistrons votre
                adresse e-mail, l’alerte choisie (le produit et le seuil, ou la
                rubrique), la date et la page de la demande. Rien d’autre.
              </p>
              <ul>
                <li>
                  Base légale : votre consentement, donné en cochant la case du
                  formulaire (jamais cochée d’avance), puis confirmé par le lien
                  de l’e-mail que vous recevez aussitôt. Sans ce clic, la
                  demande et l’adresse sont effacées au bout de 7 jours.
                </li>
                <li>
                  Usage : vous envoyer l’alerte demandée, et rien d’autre. Une
                  alerte prix part une seule fois, puis s’arrête. Le comparatif
                  part une seule fois, juste après votre confirmation, puis
                  votre adresse est effacée. Les baisses de
                  prix partent seulement quand un modèle noté baisse d’au moins
                  15&nbsp;% ou pendant les grandes promotions. La case de{" "}
                  {e.lettre ?? "la lettre du site"}, quand elle existe, est
                  facultative et séparée.
                </li>
                <li>
                  Où : dans la base de données du site, sur son serveur. Les
                  e-mails partent par Brevo (Sendinblue SAS, société française),
                  qui les envoie depuis l’Union européenne.
                </li>
                <li>
                  Arrêt : un lien en bas de chaque e-mail arrête l’alerte en un
                  clic, et votre adresse est effacée tout de suite de nos
                  alertes.
                </li>
                <li>
                  Mesure : nous comptons les demandes, les e-mails partis et les
                  clics vers les marchands depuis ces e-mails, sans relier ces
                  chiffres à votre adresse.
                </li>
              </ul>
            </Bloc>
          ) : null}

          <Bloc titre="Mesure d’audience, sans cookie">
            <p>
              Le site ne dépose aucun cookie de mesure ni de publicité, et
              n’utilise aucun outil de mesure extérieur. Les visites sont
              comptées à partir des journaux techniques du serveur, lus chaque
              minute et rangés dans une base de données hébergée sur ce même
              serveur.
            </p>
            <ul>
              <li>
                Pour une personne, nous gardons la page vue, l’heure, le site
                d’où elle vient (son nom seulement, ou la page précédente quand
                elle était déjà sur notre site), les repères de campagne du lien
                suivi (utm_source et utm_medium, par exemple « lettre »), le
                type d’appareil (téléphone, tablette, ordinateur) et le pays, lu
                dans l’adresse IP grâce à un fichier installé sur le serveur.
                Les images de partage et les icônes ne comptent pas comme des
                visites ; un guide PDF ouvert est compté à part.
              </li>
              <li>
                L’adresse IP et le navigateur ne sont pas gardés. Ils servent à
                calculer un code de visiteur qui change chaque jour ; la clé de
                calcul est effacée après deux jours, et le code ne peut plus
                être relié à personne.
              </li>
              <li>
                Pour les robots (moteurs de recherche, assistants d’IA),
                l’adresse IP et le nom du robot sont gardés, pour repérer les
                faux robots. Une visite qui a l’air automatique (navigateur sans
                langue, sans écran ou très ancien, ou plus de 30 pages en une
                heure avec le même code de visiteur) est comptée comme un robot.
              </li>
              <li>
                Le site compte aussi quelques gestes : un clic vers un marchand
                (le marchand, l’endroit du lien dans la page, le produit
                concerné), le produit conseillé à la fin du quiz (sans vos
                réponses), l’usage d’un outil, une inscription à une lettre ou à
                une alerte (le formulaire utilisé, jamais l’adresse e-mail) et,
                quand vous quittez une page, la vitesse à laquelle elle s’est
                affichée, a réagi à un toucher et est restée stable (trois
                chiffres, rien d’autre).
              </li>
              <li>
                Durée : 180 jours pour les visites, 400 jours pour les gestes.
                Ces chiffres ne servent qu’au tableau de bord de l’éditeur et ne
                sont transmis à personne.
              </li>
            </ul>
            <p>
              Les journaux bruts du serveur, qui contiennent l’adresse IP,
              servent aussi à la sécurité du site. Ils sont effacés par leur
              rotation automatique.
            </p>
          </Bloc>
          <Bloc titre="Liens vers les marchands">
            <p>
              Certains liens mènent vers Amazon ou d’autres marchands, avec un
              identifiant d’affiliation. Une fois sur leur site, c’est leur
              propre politique de confidentialité et de cookies qui s’applique.
            </p>
          </Bloc>

          <Bloc titre="Cookies">
            <p>
              Aucun cookie pour les visiteurs. L’interface d’administration et
              le tableau de bord de l’éditeur utilisent un cookie de session,
              réservé à l’équipe éditoriale.
            </p>
          </Bloc>

          <Bloc titre="Vos droits">
            <p>
              Selon le RGPD, vous pouvez demander l’accès à vos données, leur
              correction, leur suppression ou leur portabilité, et vous opposer
              à leur traitement. Écrivez à l’adresse du responsable ci-dessus.
              Si la réponse ne vous convient pas, vous pouvez saisir la CNIL
              (France) ou l’Autorité de protection des données (Belgique).
            </p>
          </Bloc>
        </div>
      </div>
    </main>
  );
}
