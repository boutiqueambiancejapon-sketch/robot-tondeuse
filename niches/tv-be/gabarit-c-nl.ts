/**
 * Welke tv kiezen (welke-tv-kiezen.be) : textes du gabarit C en néerlandais de Belgique (lot 3, 13/12/2026). Même
 * contenu que la version française (gabarit-c.ts), réécrit en néerlandais naturel (« u », « zetel », « solden »), pas
 * traduit mot à mot. Adresses : table des jumelles de niches/tv-be/adresses.ts. Années jamais en dur, aucun essai.
 */
import type { PageUsageC, SiteC } from '@/lib/gc/types'
import { mesuresEcran } from './recul'
import { profil } from './profil'

const cm = (x: number) => x.toLocaleString('nl-BE', { maximumFractionDigits: 1 })

function formaat(inch: number, tuile: string): PageUsageC {
  const m = mesuresEcran(inch)
  return {
    slug: `tv-${inch}-inch`,
    court: `${inch} inch`,
    tuile,
    titre: `Beste tv ${inch} inch`,
    requete: `tv ${inch} inch`,
    sujet: `van ${inch} inch`,
    description: `Tv’s van ${inch} inch in België: prijs van vandaag bij Coolblue en Vanden Borre naast elkaar, schermformaat in cm (${cm(m.largeur)} × ${cm(m.hauteur)}) en kijkafstand.`,
    intro: `Een tv van ${inch} inch heeft een diagonaal van ${cm(m.diagonale)} cm; het beeld is ${cm(m.largeur)} cm breed en ${cm(m.hauteur)} cm hoog, zonder de rand. De modellen hieronder zijn zowel bij Coolblue als bij Vanden Borre te koop, aan de prijs van vandaag.`,
    regles: [{ champ: 'taille_po', min: inch, max: inch, texte: `${inch} inch` }],
    perimetre: `Tv’s van ${inch} inch, te koop bij Coolblue en Vanden Borre.`,
    ancre: undefined,
    sections: [
      {
        h2: `Hoeveel plaats neemt een tv van ${inch} inch in?`,
        p: [
          `Het beeld van een tv van ${inch} inch is ${cm(m.largeur)} cm breed. Reken op enkele centimeters extra voor de rand en de voet: de exacte breedte van elk model staat op de productpagina van de winkel.`,
          `Staat de voet in het midden, laat dan wat ruimte aan beide kanten van het tv-meubel. Staan de pootjes aan de uiteinden, dan moet het meubel minstens even breed zijn als het scherm.`,
        ],
      },
    ],
  }
}

/** Hub per budget (13/12/2026) : zelfde regels als de Franse versie (gabarit-c.ts, minstens 8 tv’s onder het plafond). */
function budget(slug: string, plafond: number, court: string, tuile: string, titre: string, requete: string, intro: string): PageUsageC {
  const eur = `€ ${plafond.toLocaleString('nl-BE')}`
  return {
    slug,
    court,
    tuile,
    titre,
    requete,
    sujet: `onder ${eur}`,
    description: `${titre}: de tv’s die vandaag ${eur} of minder kosten bij Coolblue en Vanden Borre, van goedkoop naar duurder, met het aanbevolen formaat.`,
    intro,
    regles: [{ champ: '@prix', max: plafond, texte: `${eur} of minder` }],
    perimetre: `Tv’s van ${eur} of minder aan de prijs van vandaag, bij Coolblue of Vanden Borre.`,
    sections: [],
  }
}

function techno(slug: string, nom: string, valeurs: string[], tuile: string, intro: string): PageUsageC {
  return {
    slug,
    court: nom,
    tuile,
    titre: `Beste ${nom}-tv`,
    requete: `${nom}-tv`,
    sujet: nom,
    description: `${nom}-tv’s in België: prijs van vandaag bij Coolblue en Vanden Borre naast elkaar, van klein naar groot, met de aanbevolen afstand tot de zetel.`,
    intro,
    regles: [{ champ: 'techno', dans: valeurs, texte: nom }],
    perimetre: `${nom}-tv’s, te koop bij Coolblue en Vanden Borre.`,
    sections: [],
  }
}

export const gabaritNl: SiteC = {
  logo: ['Welke tv ', 'kiezen'],
  // Bloc « source citable » (pilote du 16/12/2026) : pages les plus vues de la Search Console sur 28 jours.
  citables: ['/mini-led-tv', '/tv-75-inch', '/hisense-tv'],
  nav: [
    { href: '/beste-tv', label: 'Alle tv’s' },
    { href: '/tv-55-inch', label: '55 inch' },
    { href: '/tv-65-inch', label: '65 inch' },
    { href: '/oled-tv', label: 'OLED' },
    { href: '/welke-tv-kopen', label: 'Goed kiezen' },
  ],
  pied: {
    liens: [
      { href: '/beste-tv', label: 'Alle tv’s' },
      { href: '/oled-tv', label: 'OLED-tv' },
      { href: '/welke-tv-kopen', label: 'Goed kiezen' },
      { href: '/tv-merken', label: 'Merken' },
      { href: '/wettelijke-vermeldingen', label: 'Wettelijke vermeldingen' },
      { href: '/privacybeleid', label: 'Privacy' },
    ],
    texte: 'De knoppen naar Coolblue, Vanden Borre en Amazon.be zijn partnerlinks: koopt u via zo’n link, dan krijgt de site een commissie, zonder dat uw prijs verandert. Geen enkele link verandert de volgorde van de tv’s.',
  },
  accueil: {
    title: 'Welke tv kiezen?',
    titreFixe: 'Welke tv kiezen? Formaat volgens kijkafstand en prijzen van vandaag',
    description: 'Welke tv kiezen voor uw woonkamer? Het juiste formaat volgens de afstand tot de zetel, en de modellen aan de beste prijs van vandaag bij Coolblue en Vanden Borre.',
    titre: 'Welke tv past in uw woonkamer?',
    texte: 'Geef de afstand tussen zetel en scherm in: u ziet meteen welk formaat past, en welke modellen in België vandaag het goedkoopst zijn.',
    classementTitre: 'In 55 en 65 inch: de goedkoopste per schermtechnologie',
  },
  gammes: [],
  produit: ['tv', 'tv’s'],
  classement: {
    slug: 'beste-tv',
    titre: 'Wat is de beste tv?',
    title: 'Beste tv: de modellen van Coolblue en Vanden Borre vergeleken',
    description: 'Beste tv in België: OLED, QLED en Mini-LED van 40 tot 100 inch, prijs van vandaag bij Coolblue en Vanden Borre naast elkaar, en het formaat volgens uw kijkafstand.',
    intro: 'Elke tv in deze lijst is zowel bij Coolblue als bij Vanden Borre te koop: de twee prijzen van vandaag staan naast elkaar, voor dezelfde referentie, hetzelfde formaat en hetzelfde jaar.',
    sections: [
      {
        h2: 'OLED, QLED of Mini-LED: wat is het verschil?',
        p: [
          'Op een OLED-scherm geeft elk beeldpunt zijn eigen licht en kan het volledig uit: zwart is echt zwart, ook in een donkere kamer.',
          'QLED en Mini-LED zijn lcd-schermen met verlichting achteraan. Mini-LED verdeelt die verlichting in veel kleine zones: het zwart komt dichter bij OLED en het scherm blijft erg helder, handig in een lichte kamer.',
        ],
      },
    ],
  },
  usages: [
    formaat(43, 'Slaapkamer, keuken'),
    formaat(50, 'Kleine woonkamer'),
    formaat(55, 'Meest verkocht'),
    formaat(65, 'Gemiddelde woonkamer'),
    formaat(75, 'Grote woonkamer'),
    formaat(85, 'Bioscoopgevoel'),
    techno('oled-tv', 'OLED', ['oled', 'qd-oled'], 'Diep zwart', 'Een OLED-tv dooft elk beeldpunt apart: zwart blijft zwart, ideaal voor films ’s avonds. QD-OLED-modellen (Samsung, Sony) tellen hier ook mee.'),
    techno('qled-tv', 'QLED', ['qled'], 'Helder en goedkoper', 'Een QLED-tv is een lcd-scherm met quantum dots: levendige kleuren en een goede helderheid, vaak goedkoper dan OLED bij hetzelfde formaat.'),
    budget('goedkope-tv', 800, 'Goedkoop', 'Onder € 800', 'Goedkope tv', 'goedkope tv', 'Een goedkope tv kost hier hoogstens € 800 aan de prijs van vandaag, bij Coolblue of bij Vanden Borre. Voor dat geld vindt u vooral QLED- en LED-tv’s van 40 tot 65 inch: genoeg voor een slaapkamer of een kleine woonkamer, in 4K.'),
    budget('tv-onder-1000-euro', 1000, 'Onder € 1.000', 'Onder € 1.000', 'Tv onder € 1.000', 'tv onder 1000 euro', 'Onder € 1.000 wordt de keuze breder: QLED tot 75 inch en de eerste OLED-tv’s in 48 inch. Hieronder de prijzen van vandaag bij Coolblue en Vanden Borre, van goedkoop naar duurder.'),
    budget('tv-onder-1500-euro', 1500, 'Onder € 1.500', 'Onder € 1.500', 'Tv onder € 1.500', 'tv onder 1500 euro', 'Tot € 1.500 komt een OLED van 55 of 65 inch binnen bereik, net als een Mini-LED van 75 of 85 inch. Vergelijk formaat en technologie: bij dit budget telt de kamer meer dan het merk.'),
    techno('mini-led-tv', 'Mini-LED', ['mini-led'], 'Lichte kamer', 'Een Mini-LED-tv verlicht het scherm met veel kleine zones: veel licht voor een zonnige kamer, en dieper zwart dan een gewone lcd-tv.'),
  ],
  reculs: [],
  guide: {
    slug: 'welke-tv-kopen',
    titre: 'Welke tv kopen? 4 vragen voor u koopt',
    description: 'Welke tv kopen: het formaat volgens de afstand tot de zetel, de technologie volgens het licht in de kamer, het budget en de winkel met de beste prijs van vandaag.',
    intro: 'De juiste tv hangt af van drie dingen bij u thuis: de afstand tot de zetel, het licht in de kamer en wat u bekijkt. De prijs vergelijkt u daarna in België, referentie per referentie.',
    sections: [],
  },
  // Blog met thema's (opdracht van de eigenaar, 15/12/2026) : /gidsen en /gidsen/<thema>. Pagina's van niches/tv-be/pages-nl
  // houden hun adres ; hun frontmatter `theme` deelt ze hier in.
  guides: {
    titre: 'Tv-gidsen: welke tv kiezen en hoe installeren?',
    description: 'Welk formaat voor uw kijkafstand, OLED of QLED, welke van twee modellen: de gidsen van Welke tv kiezen, met de prijzen van vandaag in België.',
    intro: 'Formaat volgens de kijkafstand, technologie volgens het licht in de kamer, twee modellen naast elkaar: elke gids beantwoordt één vraag, met de gegevens van de Belgische winkels.',
    themes: [
      {
        slug: 'kiezen',
        nom: 'Kiezen',
        titre: 'Welke tv kiezen? De gidsen om te beslissen',
        description: 'Formaat, technologie, budget: de gidsen om een tv te kiezen in België, met de prijzen van vandaag bij Coolblue en Vanden Borre.',
        intro: [
          'Formaat volgens de kijkafstand, OLED of Mini-LED volgens het licht in de kamer: elke gids beslist over één vraag.',
          'Wilt u alle modellen zien, gerangschikt op de prijs van vandaag? Dan is de lijst van alle tv’s de juiste pagina: elk model daar is zowel bij Coolblue als bij Vanden Borre te koop.',
        ],
      },
      {
        slug: 'vergelijken',
        nom: 'Vergelijken',
        titre: 'Tv-vergelijkingen: welke van twee modellen kiezen?',
        description: 'LG C6 of Samsung S95H, OLED of QLED: twee tv’s naast elkaar, zelfde formaat, gegevens van de winkels en prijs van vandaag in België.',
        intro: [
          'Elke vergelijking zet twee tv’s van hetzelfde formaat naast elkaar, of twee technologieën, met de gegevens van Coolblue en Vanden Borre.',
          'De getoonde prijs is die van de laatste prijscontrole, met de datum erbij.',
        ],
      },
      {
        slug: 'gebruik',
        nom: 'Gebruik',
        titre: 'Tv om te gamen, voor sport of de slaapkamer: welke?',
        description: 'Gamen op PS5, voetbal kijken, een slaapkamer inrichten: wat elk gebruik van een tv vraagt, en de modellen in België die passen.',
        intro: [
          'Een console vraagt een HDMI 2.1-aansluiting en 120 Hz; een wedstrijd op een zonnige namiddag vraagt veel helderheid.',
          'Deze gidsen vertrekken van het gebruik en verwijzen naar de lijst met tv’s die daarbij past.',
        ],
      },
      {
        slug: 'installeren',
        nom: 'Installeren',
        titre: 'Tv installeren: hoe ver van de zetel en aan de muur?',
        description: 'Kijkafstand, muurbeugel, soundbar: de gidsen om een tv thuis te installeren, met de maten die u vooraf neemt.',
        intro: [
          'Een goed gekozen tv stelt teleur als hij te ver van de zetel staat of te hoog aan de muur hangt.',
          'Deze gidsen geven de maten die u neemt voor u boort of een beugel koopt.',
        ],
      },
      {
        slug: 'prijs',
        nom: 'Prijs',
        titre: 'Wat kost een tv in België? Budget per formaat',
        description: 'Wat een tv kost in België per formaat en technologie, wanneer kopen: de budgetgidsen, met de prijzen van Coolblue en Vanden Borre.',
        intro: [
          'De prijs van een tv hangt eerst af van het formaat en de technologie.',
          'Voor modellen onder 800, 1.000 of 1.500 euro blijft de lijst per budget de juiste pagina, gesorteerd op de prijs van vandaag.',
        ],
      },
    ],
  },
  marques: [
    { id: 'samsung', nom: 'Samsung', intro: 'Samsung verkoopt in België QLED-, Neo QLED- (Mini-LED) en OLED-tv’s, waaronder The Frame. Dit zijn de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, aan de prijs van vandaag.' },
    { id: 'lg', nom: 'LG', intro: 'LG verkoopt OLED-tv’s (B-, C- en G-reeks) en QNED-lcd’s. Dit zijn de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, aan de prijs van vandaag.' },
    { id: 'sony', nom: 'Sony', intro: 'Sony verkoopt zijn tv’s onder de naam Bravia, in OLED en Mini-LED. Dit zijn de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, aan de prijs van vandaag.' },
    { id: 'philips', nom: 'Philips', intro: 'Veel Philips-tv’s hebben Ambilight: licht aan de zijkanten van het scherm. Dit zijn de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, aan de prijs van vandaag.' },
    { id: 'hisense', nom: 'Hisense', intro: 'Hisense verkoopt QLED- en Mini-LED-tv’s, vaak in heel grote formaten. Dit zijn de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, aan de prijs van vandaag.' },
    { id: 'tcl', nom: 'TCL', intro: 'TCL verkoopt QLED- en Mini-LED-tv’s. Dit zijn de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, aan de prijs van vandaag.' },
  ],
  prefixeMarque: '/',
  suffixeMarque: '-tv',
  indexMarques: {
    slug: 'tv-merken',
    titre: 'Welk tv-merk kiezen? 6 merken en hun prijzen',
    description: 'Samsung, LG, Sony, Philips, Hisense, TCL: welk tv-merk kiezen, met hun modellen bij Coolblue en Vanden Borre en de beste prijs van vandaag.',
    intro: 'Elke merkpagina toont de modellen die zowel bij Coolblue als bij Vanden Borre te koop zijn, gerangschikt volgens de prijs van vandaag.',
  },
  autres: { slug: 'andere-tv', titre: 'Andere tv’s', description: 'De andere tv’s die in België te koop zijn.', intro: 'De andere tv’s die in België te koop zijn.' },
  noteMethode: 'Voorlopig geen score op 10: de lijsten staan gerangschikt volgens de prijs van vandaag. De site heeft geen enkele tv zelf uitgeprobeerd.',
  profil,
}
