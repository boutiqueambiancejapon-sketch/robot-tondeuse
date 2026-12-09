/**
 * Barème public de Quel matelas choisir : la note sur 10 dit si l'on peut acheter sans essayer en magasin. Elle ne juge pas le
 * confort (aucun matelas n'a été essayé par le site) : elle compte l'essai à domicile, le retour gratuit, la garantie,
 * les labels, la transparence de la fiche (densités publiées) et la fabrication en France. Un critère non publié ne
 * compte ni pour ni contre ; sous 60 % de points connus, pas de note. Paliers posés le 08/12/2026, jamais déplacés pour
 * un modèle ou un partenaire. Les lits ont leur propre barème (sécurité, taille, bois, usages, service) : niches/literie/lits.ts.
 */
import type { Bareme } from '../types'
import { baremeLits } from './lits'

export const bareme: Bareme = {
  confianceMin: 60,
  parCategorie: { lits: baremeLits },
  criteres: [
    { id: 'essai', titre: 'Essai chez soi', champ: 'essai_nuits', max: 2.5, sens: 'haut', paliers: [{ des: 30, points: 1 }, { des: 60, points: 1.5 }, { des: 100, points: 2 }, { des: 365, points: 2.5 }] },
    { id: 'retour', titre: 'Retour gratuit', champ: 'retour_gratuit', max: 1.5, sens: 'haut', paliers: [{ des: 1, points: 1.5 }] },
    { id: 'garantie', titre: 'Garantie', champ: 'garantie_ans', max: 2, sens: 'haut', paliers: [{ des: 2, points: 0.5 }, { des: 5, points: 1.25 }, { des: 10, points: 2 }] },
    { id: 'labels', titre: 'Labels', champ: 'certifications_n', max: 1.5, sens: 'haut', paliers: [{ des: 1, points: 0.75 }, { des: 2, points: 1.5 }] },
    { id: 'fiche', titre: 'Fiche détaillée', champ: 'densites_publiees', max: 1.5, sens: 'haut', paliers: [{ des: 1, points: 1.5 }] },
    { id: 'france', titre: 'Fabriqué en France', champ: 'fabrication_fr', max: 1, sens: 'haut', paliers: [{ des: 1, points: 1 }] },
  ],
}
