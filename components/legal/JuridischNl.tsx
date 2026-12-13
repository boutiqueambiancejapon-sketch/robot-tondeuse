/**
 * Pages légales en néerlandais (sites belges, Welke tv kiezen) : /wettelijke-vermeldingen et /privacybeleid.
 * Même contenu que /mentions-legales et /confidentialite (recette du 13/12/2026 : pages NL en français et sans lien).
 * Servies seulement quand le site est en néerlandais ; noindex comme les pages FR.
 */
import type { ReactNode } from 'react'
import Link from 'next/link'
import { niche } from '@/niche.config'
import { siteActif } from '@/niches'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { PageTitle } from '@/components/v2/PageTitle'

function Blok({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section>
      <h2>{titel}</h2>
      {children}
    </section>
  )
}

export function WettelijkeVermeldingen() {
  return (
    <main id="main-content" className="v2">
      <div className="wrap lst legal">
        <PageTitle title="Wettelijke vermeldingen" crumbs={[{ href: '/', label: 'Home' }, { label: 'Wettelijke vermeldingen' }]} />
        <div className="prose">
          <Blok titel="Uitgever van de site">
            <div>
              <p>Site: {niche.siteName} — https://{niche.domain}</p>
              <p>Houder: Mathias Cetani</p>
              <p>Ondernemingsnummer (KBO) en btw: BE 0683.927.006</p>
              <p>Adres: Lindestraat 94, 1785 Merchtem, België</p>
              <p>E-mail: {siteActif.email.adresse ?? 'eigen adres wordt aangemaakt'}</p>
              <p>Verantwoordelijke uitgever: Mathias Cetani</p>
            </div>
          </Blok>
          <Blok titel="Hosting">
            <div>
              <p>one.com, virtuele privéserver beheerd door Hostnet B.V.</p>
              <p>De Ruyterkade 6, 1013 AA Amsterdam, Nederland</p>
            </div>
          </Blok>
          <Blok titel="Intellectuele eigendom">
            <p>
              Alle inhoud van deze site (teksten, beelden, grafisch werk, logo, iconen…) is eigendom van {niche.siteName}, tenzij anders vermeld. Elke
              overname, aanpassing of publicatie van de site of een deel ervan is verboden zonder voorafgaande schriftelijke toestemming.
            </p>
          </Blok>
          <Blok titel="Persoonsgegevens">
            <p>
              Hoe we persoonsgegevens verzamelen en verwerken, leest u in ons{' '}
              <Link className="lnk" href="/privacybeleid">
                privacybeleid
              </Link>
              .
            </p>
          </Blok>
          <Blok titel="Partnerlinks">
            <p>
              Sommige links op {niche.siteName} zijn partnerlinks naar de vermelde winkels. Koopt u iets na een klik op zo’n link, dan kan {niche.siteName} een
              commissie krijgen, zonder dat u meer betaalt. Die inkomsten houden de site draaiende en onafhankelijk. Partnerschappen hebben geen invloed
              op de inhoud.
            </p>
          </Blok>
        </div>
      </div>
    </main>
  )
}

export function Privacybeleid() {
  return (
    <main id="main-content" className="v2">
      <div className="wrap lst legal">
        <PageTitle title="Privacybeleid" meta="Bijgewerkt op 13 december 2026." crumbs={[{ href: '/', label: 'Home' }, { label: 'Privacy' }]} />
        <div className="prose">
          <Blok titel="Verwerkingsverantwoordelijke">
            <p>
              Naam: Mathias Cetani
              <br />
              E-mail: eigen adres wordt aangemaakt
              <br />
              Site: {niche.siteName}, https://{niche.domain}
            </p>
          </Blok>
          {alertesOuvertes() ? (
            <Blok titel="Prijsalerts per e-mail">
              <p>
                Maakt u een prijsalert aan, dan bewaren we uw e-mailadres, de gekozen alert (het toestel en de drempelprijs), de datum en de pagina van de
                aanvraag. Niets anders.
              </p>
              <ul>
                <li>
                  Rechtsgrond: uw toestemming, gegeven door het vakje in het formulier aan te vinken (nooit vooraf aangevinkt) en bevestigd via de link in
                  de e-mail die u meteen krijgt. Zonder die klik worden de aanvraag en het adres na 7 dagen gewist.
                </li>
                <li>Gebruik: u de gevraagde alert sturen, en niets anders. Een prijsalert vertrekt één keer en stopt dan.</li>
                <li>
                  Waar: in de database van de site, op haar eigen server. De e-mails vertrekken via Brevo (Sendinblue SAS, een Frans bedrijf), vanuit de
                  Europese Unie.
                </li>
                <li>Stoppen: met de link onderaan elke e-mail stopt u de alert in één klik, en uw adres wordt meteen uit onze alerts gewist.</li>
                <li>Meting: we tellen de aanvragen, de verstuurde e-mails en de klikken naar de winkels, zonder die cijfers aan uw adres te koppelen.</li>
              </ul>
            </Blok>
          ) : null}
          <Blok titel="Bezoekersmeting, zonder cookie">
            <p>
              De site plaatst geen meet- of advertentiecookies en gebruikt geen externe meettool. Bezoeken worden geteld uit de technische logbestanden
              van de server, die elke minuut worden gelezen en bewaard in een database op diezelfde server.
            </p>
            <ul>
              <li>
                Per bezoeker bewaren we de bekeken pagina, het uur, de site waar u vandaan komt (alleen de naam), de campagnelabels van de gevolgde link
                (utm_source en utm_medium), het soort toestel (gsm, tablet, computer) en het land, afgeleid uit het IP-adres.
              </li>
              <li>
                Het IP-adres en de browser worden niet bewaard. Ze dienen om een bezoekerscode te berekenen die elke dag verandert; de rekensleutel wordt
                na twee dagen gewist, zodat de code aan niemand meer te koppelen is.
              </li>
              <li>
                Voor robots (zoekmachines, AI-assistenten) bewaren we het IP-adres en de naam van de robot, om valse robots te herkennen.
              </li>
              <li>
                De site telt ook enkele handelingen: een klik naar een winkel (de winkel, de plaats van de link, het toestel), het gebruik van een tool,
                een inschrijving voor een alert (het formulier, nooit het e-mailadres) en de laadsnelheid van de pagina (drie cijfers, niets meer).
              </li>
              <li>Bewaartermijn: 180 dagen voor bezoeken, 400 dagen voor handelingen. Deze cijfers worden aan niemand doorgegeven.</li>
            </ul>
            <p>De ruwe logbestanden van de server, met het IP-adres, dienen ook voor de beveiliging. Ze worden automatisch gewist.</p>
          </Blok>
          <Blok titel="Links naar winkels">
            <p>
              Sommige links leiden naar Coolblue, Vanden Borre, Amazon.be of andere winkels, met een partnercode. Op hun site geldt hun eigen privacy- en
              cookiebeleid.
            </p>
          </Blok>
          <Blok titel="Cookies">
            <p>Geen enkele cookie voor bezoekers. Alleen de beheeromgeving van de uitgever gebruikt een sessiecookie.</p>
          </Blok>
          <Blok titel="Uw rechten">
            <p>
              Volgens de AVG kunt u inzage, verbetering, verwijdering of overdracht van uw gegevens vragen, en bezwaar maken tegen de verwerking. Schrijf
              naar het adres van de verantwoordelijke hierboven. Bent u niet tevreden met het antwoord, dan kunt u terecht bij de
              Gegevensbeschermingsautoriteit (België).
            </p>
          </Blok>
        </div>
      </div>
    </main>
  )
}
