/**
 * Barème public des robots aspirateurs laveurs : 7 critères, 10 points. Ce sont aussi les 7 axes du radar
 * (lib/modele/radar.ts lit les critères dans cet ordre). Chaque palier se lit « à partir de » (sens haut) ou
 * « jusqu'à » (sens bas). Un critère non publié ne compte ni pour ni contre ; sous 60 % de points connus, pas de note.
 * Paliers posés le 29/11/2026 sur les valeurs publiées par les marques (16 600 à 40 000 Pa, eau chaude 40 à 100 °C,
 * seuils 20 à 60 mm, bruit 60 à 64 dB). Ne jamais les déplacer pour un modèle ou un partenaire.
 */
import type { Bareme } from '../types'

export const bareme: Bareme = {
  confianceMin: 60,
  criteres: [
    { id: 'aspiration', titre: 'Aspiration', champ: 'aspiration_pa', max: 2, sens: 'haut', paliers: [{ des: 15000, points: 1 }, { des: 25000, points: 1.5 }, { des: 35000, points: 2 }] },
    { id: 'autonomie', titre: 'Autonomie', champ: 'autonomie_min', max: 1, sens: 'haut', paliers: [{ des: 120, points: 0.5 }, { des: 180, points: 1 }] },
    { id: 'station', titre: 'Station', champ: 'eau_chaude_c', max: 2, sens: 'haut', paliers: [{ des: 45, points: 1 }, { des: 75, points: 1.5 }, { des: 90, points: 2 }] },
    { id: 'serpillere', titre: 'Serpillière', champ: 'relevage_mm', max: 1, sens: 'haut', paliers: [{ des: 7, points: 0.5 }, { des: 15, points: 1 }] },
    { id: 'obstacles', titre: 'Seuils', champ: 'franchissement_mm', max: 2, sens: 'haut', paliers: [{ des: 20, points: 1 }, { des: 35, points: 1.5 }, { des: 50, points: 2 }] },
    { id: 'bruit', titre: 'Silence', champ: 'bruit_db', max: 1, sens: 'bas', paliers: [{ des: 65, points: 0.5 }, { des: 61, points: 1 }] },
    { id: 'prix', titre: 'Prix', champ: 'prix_eur', max: 1, sens: 'bas', paliers: [{ des: 1000, points: 0.5 }, { des: 600, points: 1 }] },
  ],
}
