/**
 * Barème public des vidéoprojecteurs : 5 critères, ce sont aussi les 5 axes du radar (lib/modele/radar.ts les lit dans
 * cet ordre). Chaque palier se lit « à partir de » (sens haut) ou « jusqu'à » (sens bas). Un critère non publié ne
 * compte ni pour ni contre ; sous 60 % de points connus, pas de note. Paliers posés le 02/12/2026 sur les valeurs
 * publiées (300 à 5 700 lumens, 1080p ou 4K, latence de 4 à 50 ms, 8 à 50 W). Ne jamais les déplacer pour un modèle
 * ou un partenaire. Lumière : seuls les lumens mesurés selon une norme (ISO 21118 ou ANSI) comptent.
 */
import type { Bareme } from '../types'

export const bareme: Bareme = {
  confianceMin: 60,
  criteres: [
    { id: 'lumiere', titre: 'Lumière', champ: 'lumens', max: 2, sens: 'haut', paliers: [{ des: 1000, points: 0.5 }, { des: 2000, points: 1 }, { des: 3000, points: 1.5 }, { des: 4000, points: 2 }] },
    { id: 'image', titre: 'Image', champ: 'definition_px', max: 1.5, sens: 'haut', paliers: [{ des: 1920, points: 0.5 }, { des: 3840, points: 1.5 }] },
    { id: 'jeux', titre: 'Jeux', champ: 'latence_ms', max: 1.5, sens: 'bas', paliers: [{ des: 40, points: 0.5 }, { des: 20, points: 1 }, { des: 10, points: 1.25 }, { des: 5, points: 1.5 }] },
    { id: 'son', titre: 'Son', champ: 'son_w', max: 1, sens: 'haut', paliers: [{ des: 15, points: 0.5 }, { des: 30, points: 0.75 }, { des: 50, points: 1 }] },
    { id: 'prix', titre: 'Prix', champ: 'prix_eur', max: 1.5, sens: 'bas', paliers: [{ des: 2500, points: 0.5 }, { des: 1800, points: 1 }, { des: 1200, points: 1.5 }] },
  ],
}
