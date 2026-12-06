/**
 * Barème public des écrans de projection (propriétaire, 06/12/2026 : « simple et public dans le code, jamais de page de
 * méthode »). 5 critères, 10 points. Chaque palier se lit « à partir de » (sens haut) ou « jusqu'à » (sens bas). Un
 * critère non publié ne compte ni pour ni contre ; sous 80 % de points connus, pas de note (un écran sans prix public
 * ni garantie aurait sinon 9 sur 10 sur trois critères). Prix : prix public de la
 * marque (le prix Amazon change chaque nuit et n'existe pas pour tous). Ne jamais déplacer un palier pour un modèle.
 */
import type { Bareme } from '../../types'

export const baremeEcrans: Bareme = {
  confianceMin: 80,
  criteres: [
    { id: 'taille', titre: 'Taille', champ: 'diagonale_po', max: 2, sens: 'haut', paliers: [{ des: 90, points: 1 }, { des: 100, points: 1.5 }, { des: 120, points: 2 }] },
    { id: 'lumiere', titre: 'Pièce claire', champ: 'anti_lumiere', max: 2.5, sens: 'haut', paliers: [{ des: 1, points: 2.5 }] },
    { id: 'confort', titre: 'Confort', champ: 'motorise', max: 1.5, sens: 'haut', paliers: [{ des: 1, points: 1.5 }] },
    { id: 'garantie', titre: 'Garantie', champ: 'garantie_ans', max: 1.5, sens: 'haut', paliers: [{ des: 2, points: 0.5 }, { des: 3, points: 1 }, { des: 5, points: 1.5 }] },
    { id: 'prix', titre: 'Prix', champ: 'prix_public_eur', max: 2.5, sens: 'bas', paliers: [{ des: 2000, points: 0.5 }, { des: 1000, points: 1.5 }, { des: 500, points: 2.5 }] },
  ],
}
