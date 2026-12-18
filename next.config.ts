import type { NextConfig } from 'next'
import avisLots from './data/avis-lots.json'

// Avis générés : une version passée dans une page de gamme renvoie vers elle (même règle que redirectionsGammes, lib/avis-base.ts).
const redirectionsGammes = (avisLots.lots as { gammes?: { id: string; ids: string[] }[] }[])
  .flatMap((l) => l.gammes ?? [])
  .flatMap((g) => g.ids.filter((id) => id !== g.id).map((id) => ({ source: `/avis-${id}`, destination: `/avis-${g.id}`, permanent: true })))

// Site lu par le moteur (niches/<site>/) : NEXT_PUBLIC_SITE=_modele npm run build ; Quel Robot Tondeuse par défaut.
// Polices et thème du site sont des fichiers : ils sont choisis ici, le reste par niches/index.ts.
const SITE = process.env.NEXT_PUBLIC_SITE || 'robot-tondeuse'
if (!/^[a-z0-9_-]+$/.test(SITE)) throw new Error(`NEXT_PUBLIC_SITE invalide : ${SITE}`)

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  // unpkg.com pour le CSS Leaflet (chargé runtime sur /superficie)
  "style-src 'self' 'unsafe-inline' https://unpkg.com",
  "img-src 'self' data: https:",
  "font-src 'self'",
  // Tuiles satellite Esri + geocoding Nominatim pour /superficie
  "connect-src 'self' https://affiliate-api.amazon.fr https://api.github.com https://nominatim.openstreetmap.org https://server.arcgisonline.com https://services.arcgisonline.com",
].join('; ')

// Pages propres à Quel Robot Tondeuse : fermées (404) sur les autres sites du moteur, qui ne servent que leurs pages.
const PAGES_QRT = ['auteurs', 'black-friday-robot-tondeuse', 'blog', 'calculateur-rentabilite-robot-tondeuse', 'calendrier-du-gazon', 'choisir', 'code-promo', 'comparatifs', 'comparer', 'deals', 'fiche-hivernage-robot-tondeuse', 'idee-cadeau-robot-tondeuse', 'marques', 'promo-husqvarna', 'promo-mammotion', 'promo-segway-navimow', 'quiz', 'robot-piscine', 'robots-tondeuses', 'simulateur', 'superficie']
const QRT = SITE === 'robot-tondeuse'

// Redirections propres aux autres sites du moteur. Vidéoprojecteur (06/12/2026) : deux listes devenues des pages hub
// (une intention, une page) ; l'ancienne adresse renvoie vers la nouvelle.
const REDIRECTIONS_SITE: Record<string, ({ source: string; destination: string } & ({ permanent: true } | { statusCode: 301 }))[]> = {
  // Bultex a refusé l'affiliation (propriétaire, 16/12/2026) : ses deux fiches renvoient en 301 (demande du propriétaire) vers la page « Alternative à Bultex ».
  literie: [
    { source: '/matelas/lm-bultex-tichou', destination: '/guides/alternative-bultex', statusCode: 301 },
    { source: '/sommiers/lm-bultex-extra-plat', destination: '/guides/alternative-bultex', statusCode: 301 },
  ],
  videoprojecteur: [
    { source: '/videoprojecteur-films', destination: '/videoprojecteur-4k', permanent: true },
    { source: '/videoprojecteur-moins-de-1-metre', destination: '/videoprojecteur-ultra-courte-focale', permanent: true },
  ],
}

// Aperçu statique pour l'iPhone du propriétaire (apercu.85-190-127-13.sslip.io/<dossier>/), jamais en production :
// APERCU_BASE=/literie range tout le site sous ce dossier (scripts/usine/apercu-statique.sh).
// Préversion de QRT en gabarit C (mission du 18/12/2026) : jamais en production tant que le propriétaire n'a pas dit oui.
const QRT_GC = QRT && process.env.NEXT_PUBLIC_QRT_GC === '1'

const APERCU = process.env.APERCU_BASE && /^\/[a-z0-9-]+$/.test(process.env.APERCU_BASE) ? process.env.APERCU_BASE : undefined

const nextConfig: NextConfig = {
  // Une page lente ne fait plus jamais échouer une mise en ligne (propriétaire, 14/12/2026 : « plus possible de bloquer sur
  // des conneries comme ça ») : 5 minutes par page au lieu de 60 s. La lenteur se corrige à part, sans bloquer les sites.
  staticPageGenerationTimeout: 300,
  // Deux constructions du même site bilingue côte à côte (Quelle TV choisir : .next = FR, .next-nl = NL), 13/12/2026.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  ...(APERCU ? { basePath: APERCU } : {}),
  // Build sobre en mémoire quand le serveur est chargé (BUILD_CPUS=1) : moins de workers de génération statique.
  ...(process.env.BUILD_CPUS ? { experimental: { cpus: Math.max(1, Number(process.env.BUILD_CPUS) || 1) } } : {}),
  // Contrôle « aucune page lente » (14/12/2026) : PAGE_TIMEOUT=20 fait échouer le build si une page dépasse 20 s.
  // Sans la variable : le délai par défaut ci-dessus (mises en ligne inchangées).
  ...(Number(process.env.PAGE_TIMEOUT) > 0 ? { staticPageGenerationTimeout: Number(process.env.PAGE_TIMEOUT) } : {}),
  turbopack: {
    resolveAlias: {
      '@site-actif/fonts': `./niches/${SITE}/fonts.ts`,
      // QRT en gabarit C (préversion du 18/12/2026, NEXT_PUBLIC_QRT_GC=1) : thème et styles du gabarit C aux couleurs de QRT.
      '@site-actif/theme.css': QRT_GC ? './niches/robot-tondeuse/theme-c.css' : `./niches/${SITE}/theme.css`,
      // Styles du gabarit A (sites produits à mascotte) ; feuille vide pour les autres sites.
      '@site-actif/gabarit.css': QRT_GC ? './niches/robot-tondeuse/gabarit-c.css' : `./niches/${SITE}/gabarit.css`,
      '@site-actif/menu': `./niches/${SITE}/menu.ts`,
      // Seul le site construit dans le JavaScript du navigateur (18/12/2026) : « @/niches » chargeait les catalogues
      // de tous les sites (≈ 1,3 Mo de trop par page). Tests et scripts gardent niches/index.ts.
      '@/niches': './niches/actif.ts',
      '@site-actif/niche': `./niches/${SITE}/index.ts`,
    },
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
  ...(QRT ? {} : { rewrites: async () => ({ beforeFiles: PAGES_QRT.flatMap((p) => [`/${p}`, `/${p}/:reste*`].map((source) => ({ source, destination: '/page-fermee-sur-ce-site' }))), afterFiles: [], fallback: [] }) }),
  redirects: async () => (!QRT ? (REDIRECTIONS_SITE[SITE] ?? []) : [
    ...redirectionsGammes,
    // Préversion du menu, devenue le menu du site (accord du propriétaire, 29/11/2026).
    { source: '/apercu-menu', destination: '/', permanent: true },
    // Page « comment nous notons » supprimée à la demande du propriétaire (28/11/2026).
    { source: '/comment-nous-notons', destination: '/', permanent: true },
    // Auteur : Thomas remplacé par Mathias, le vrai propriétaire (28/11/2026).
    { source: '/auteurs/thomas', destination: '/auteurs/mathias', permanent: true },
    // Migration DA Atelier Vert : /simulateur → /superficie (slug SEO-friendly)
    { source: '/simulateur', destination: '/superficie', permanent: true },

    // ── Stubs SEO → articles complets ────────────────────────────────────
    // Ces pages étaient des placeholders vides nuisant à l'indexation.
    // Chaque stub est redirigé 301 vers son article de fond correspondant.
    { source: '/robot-tondeuse-pente',           destination: '/comment-choisir-robot-tondeuse-terrain-en-pente',   permanent: true },
    { source: '/robot-tondeuse-rtk',             destination: '/robot-tondeuse-navigation-rtk-guide-complet',       permanent: true },
    { source: '/robot-tondeuse-vision-ia',        destination: '/robot-tondeuse-lidar-top-5-2026',                   permanent: true },
    { source: '/robot-tondeuse-multi-zones',      destination: '/robot-tondeuse-multi-zones-jardins-separes-2026',  permanent: true },
    { source: '/robot-tondeuse-haut-de-gamme',   destination: '/meilleur-robot-tondeuse-2026',                      permanent: true },
    { source: '/robot-tondeuse-connecte',         destination: '/robot-tondeuse-connecte-wifi-smart-home-guide',    permanent: true },
    { source: '/robot-tondeuse-grande-surface',   destination: '/quel-robot-tondeuse-pour-3000m2-grand-domaine-2026', permanent: true },
    { source: '/entretien-robot-tondeuse',        destination: '/comment-entretenir-son-robot-tondeuse-guide-complet', permanent: true },
    { source: '/robot-tondeuse-rapport-qualite-prix', destination: '/meilleur-robot-tondeuse-pas-cher-top-2026',   permanent: true },
    { source: '/robot-tondeuse-500m2',            destination: '/quel-robot-tondeuse-jardin-500-1000-m2-moyen',    permanent: true },
    { source: '/installation-robot-tondeuse',     destination: '/comment-installer-robot-tondeuse-soi-meme',       permanent: true },
    { source: '/robot-tondeuse-bruit-voisinage',  destination: '/robot-tondeuse-bruit-voisinage-reglementation',   permanent: true },
    { source: '/depannage-robot-tondeuse',        destination: '/robot-tondeuse-ne-charge-plus-diagnostic-solutions', permanent: true },
    { source: '/hivernage-robot-tondeuse',        destination: '/comment-hiverner-son-robot-tondeuse',              permanent: true },
    { source: '/robot-tondeuse-pas-cher',         destination: '/meilleur-robot-tondeuse-pas-cher-top-2026',        permanent: true },
    // Page de 106 mots qui annonçait un guide « publié prochainement » : le quiz répond à la question.
    { source: '/quel-robot-tondeuse-pour-mon-jardin', destination: '/quiz', permanent: true },
    // Page de 309 mots, en doublon du guide complet (règle « page ou section », propriétaire 29/11/2026).
    { source: '/robot-tondeuse-terrain-complexe', destination: '/robot-tondeuse-terrain-complexe-pentes-obstacles', permanent: true },
    // Doublon « 2 000 m² » de mai (même intention) fusionné dans le guide mis à jour le 06/12/2026.
    { source: '/robot-tondeuse-2000m2', destination: '/quel-robot-tondeuse-pour-2000m2-guide-achat', permanent: true },
    // Adresses « /test-… » : le site n'essaie pas les robots, elles passent en « /avis-… » (une par passage).
    { source: '/test-mammotion-yuka-mini-2-avis', destination: '/avis-mammotion-yuka-mini-2', permanent: true },
    { source: '/test-husqvarna-automower-450x-nera-avis', destination: '/avis-husqvarna-automower-450x-nera', permanent: true },
    // Ancienne adresse « luba-2 » d'un avis qui porte sur le Luba 3 AWD 3000.
    { source: '/test-mammotion-luba-2-awd-avis', destination: '/avis-mammotion-luba-3-awd', permanent: true },
    // Avis d'une version fusionné dans la page de la gamme (propriétaire 29/11/2026 : une page par gamme).
    { source: '/avis-mammotion-luba-3-awd-3000', destination: '/avis-mammotion-luba-3-awd', permanent: true },
  ]),
  headers: async () => [
    {
      source: '/((?!admin|api/cms).*)',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: csp },
      ],
    },
  ],
}

export default nextConfig
