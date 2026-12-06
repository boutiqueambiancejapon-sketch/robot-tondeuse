/**
 * lib/home-hubs.ts — listes de pages par jardin, par besoin et par comparatif (utilisées par /comparatifs).
 * Chaque section liste les hubs (slug, label, description) à afficher.
 */

export type HubSectionItem = {
  href: string
  label: string
  description?: string
  badge?: string
}

// ─── Par jardin (taille + contrainte) ────────────────────────────────────

export const PAR_JARDIN_ITEMS: HubSectionItem[] = [
  { href: '/robot-tondeuse-petit-jardin', label: 'Petit jardin', description: 'Moins de 500 m², urbain ou pavillonnaire compact.' },
  { href: '/quel-robot-tondeuse-jardin-500-1000-m2-moyen', label: '500 m²', description: 'Le palier moyen, pavillonnaire classique.' },
  { href: '/robot-tondeuse-1000m2', label: '1 000 m²', description: 'Grande maison, propriétés rurales.' },
  { href: '/quel-robot-tondeuse-pour-2000m2-guide-achat', label: '2 000 m²', description: 'Grande propriété, dénivelés, zones multiples.' },
  { href: '/quel-robot-tondeuse-pour-3000m2-grand-domaine-2026', label: 'Grande surface', description: '3 000 m² et plus — propriétés, parcs.' },
  { href: '/comment-choisir-robot-tondeuse-terrain-en-pente', label: 'Terrain en pente', description: 'Modèles validés sur 35 % à 80 % de dénivelé.' },
  { href: '/robot-tondeuse-terrain-complexe-pentes-obstacles', label: 'Terrain complexe', description: 'Pentes, obstacles, formes irrégulières.' },
  { href: '/robot-tondeuse-multi-zones-jardins-separes-2026', label: 'Multi-zones', description: 'Jardins séparés ou plusieurs zones distinctes.' },
]

// ─── Par technologie ─────────────────────────────────────────────────────

export const PAR_BESOIN_ITEMS: HubSectionItem[] = [
  { href: '/robot-tondeuse-sans-fil-peripherique', label: 'Sans fil périphérique', description: 'Plus de câble enterré, navigation autonome.', badge: 'Tendance' },
  { href: '/robot-tondeuse-silencieux', label: 'Silencieux', description: 'Moins de 60 dB — idéal copropriété et voisinage.' },
  { href: '/robot-tondeuse-connecte-wifi-smart-home-guide', label: 'Connecté', description: 'WiFi, Alexa, Google Home, app premium.' },
  { href: '/robot-tondeuse-navigation-rtk-guide-complet', label: 'GPS RTK', description: 'Précision centimétrique pour les grands terrains.' },
  { href: '/robot-tondeuse-lidar-top-5-2026', label: 'LiDAR et vision', description: 'Capteurs laser et caméras pour se repérer sans câble.' },
]

// ─── Comparatifs (par budget / sélections phares) ───────────────────────

export const COMPARATIFS_ITEMS: HubSectionItem[] = [
  { href: '/meilleur-robot-tondeuse-2026', label: 'Top 2026', description: 'Notre sélection des 10 meilleurs modèles, notés sur fiche et sources.', badge: 'À jour' },
  { href: '/meilleur-robot-tondeuse-pas-cher-top-2026', label: 'Pas cher (< 600 €)', description: 'Modèles efficaces sans vous ruiner.' },
  { href: '/meilleur-robot-tondeuse-haut-de-gamme', label: 'Haut de gamme', description: 'Husqvarna NERA, Mammotion Luba, Worx Vision.' },
]

// ─── Guides & conseils (autour du robot) ────────────────────────────────

export const GUIDES_ITEMS: HubSectionItem[] = [
  { href: '/comment-choisir-robot-tondeuse', label: 'Comment choisir', description: 'Les 5 critères qui comptent vraiment.' },
  { href: '/robot-tondeuse-vs-thermique', label: 'Robot vs thermique', description: 'Avantages, inconvénients, ROI sur 7 ans.' },
  { href: '/comment-installer-robot-tondeuse-soi-meme', label: 'Installation', description: 'Câble périphérique, sans fil, mise en service.' },
  { href: '/comment-entretenir-son-robot-tondeuse-guide-complet', label: 'Entretien', description: 'Lames, batterie, nettoyage, mises à jour.' },
  { href: '/comment-hiverner-son-robot-tondeuse', label: 'Hivernage', description: 'Comment remiser correctement votre robot.' },
  { href: '/horaires-tonte-reglementation', label: 'Réglementation FR', description: 'Horaires, voisinage, canicule, exemptions.' },
]

// ─── Pelouse & jardin (astuces gazon, hors robot) ────────────────────────

export const PELOUSE_JARDIN_ITEMS: HubSectionItem[] = [
  { href: '/comment-avoir-un-beau-gazon-bien-vert', label: 'Avoir un beau gazon', description: 'Les bons gestes pour une pelouse dense et bien verte.' },
  { href: '/comment-bien-arroser-sa-pelouse', label: 'Bien arroser sa pelouse', description: 'Fréquence, dose, horaires — éviter les erreurs courantes.' },
  { href: '/quand-et-comment-scarifier-sa-pelouse', label: 'Scarifier la pelouse', description: 'Quand, comment, avec quel outil — guide saisonnier.' },
  { href: '/comment-enlever-mousse-gazon', label: 'Enlever la mousse', description: 'Solutions naturelles et chimiques selon le terrain.' },
  { href: '/quel-gazon-semer-pour-robot-tondeuse', label: 'Quel gazon semer', description: 'Variétés rustiques, tontes courtes, ensoleillement.' },
  { href: '/pelouse-abimee-comment-reparer-gazon', label: 'Réparer un gazon abîmé', description: 'Regarnissage, terreau, étapes pour récupérer une pelouse.' },
  { href: '/pourquoi-mon-gazon-jaunit', label: 'Pourquoi mon gazon jaunit', description: 'Diagnostiquer les causes et redonner de la vigueur.' },
  { href: '/premiere-tonte-printemps-robot-tondeuse', label: 'Première tonte du printemps', description: 'Hauteur, fréquence, démarrage de la saison.' },
]
