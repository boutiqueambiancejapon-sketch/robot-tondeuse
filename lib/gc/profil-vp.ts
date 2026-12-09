/**
 * lib/gc/profil-vp.ts — profil du site de référence (Meilleur Vidéoprojecteur) : filtres, chiffres des cartes et recul
 * pour 100 pouces. C'est le profil de tout site du gabarit C qui n'en déclare pas (lib/gc/profil.ts). Reprend à
 * l'identique ce que les composants faisaient avant le 08/12/2026.
 */
import type { ProfilC } from './profil'
import { BUDGETS, TYPES, budget, est4k, lumiereV2, lumsV2, lumTxt, recul100, reculTxt, specsTxt, typesV2 } from './v2'

export const PROFIL_VP: ProfilC = {
  budgets: BUDGETS,
  budget,
  finDescFiche: 'taille d’image selon le recul',
  criteresMarque: 'luminosité, 4K, latence, taille d’image selon le recul',
  mentionLiens: 'Liens partenaires : commission pour le site, même prix pour vous.',
  majPrix: 'Prix du jour chez Amazon et la Fnac, avec l’heure du relevé. Liens partenaires.',
  aideListe: 'Filtrez par recul, budget et lumière ; cochez 2 ou 3 modèles pour les comparer ligne à ligne.',
  titreUsages: 'Par usage et par recul',
  filtres: [
    { nom: 'type', titre: 'Où le poser', items: TYPES, test: (_f, p, v) => typesV2(p).includes(v) },
    { nom: 'image', titre: 'Définition', items: [['4k', '4K'], ['hd', '1080p']], test: (_f, p, v) => (v === '4k') === est4k(p) },
    { nom: 'lumiere', titre: 'Source de lumière', items: [['laser', 'Laser'], ['led', 'LED'], ['lampe', 'Lampe']], test: (_f, p, v) => lumiereV2(p) === v },
    { nom: 'lum', titre: 'Luminosité (norme ISO ou ANSI)', items: [['l2000', '2 000 lumens et plus'], ['l3000', '3 000 lumens et plus']], test: (_f, p, v) => lumsV2(p).includes(v) },
  ],
  attrs: (p) => ({ type: typesV2(p).join(' '), image: est4k(p) ? '4k' : 'hd', lumiere: lumiereV2(p), lum: lumsV2(p).join(' ') }),
  attrsFin: (p) => ({ lumens: typeof p.caracteristiques.lumens === 'number' ? String(p.caracteristiques.lumens) : '' }),
  specs: specsTxt,
  court: lumTxt,
  repere: (p) => ({ txt: reculTxt(p), r: recul100(p) }),
  comparateur: true,
  panneau: ({ a, n, budget: b }) => [
    { titre: 'Où le poser', liens: TYPES.map(([k, l]) => ({ href: a(`type=${k}`), label: l, n: n((p) => typesV2(p).includes(k)) })) },
    b,
    {
      titre: 'Image et lumière',
      liens: [
        { href: a('image=4k'), label: '4K', n: n((p) => est4k(p)) },
        { href: a('lumiere=laser'), label: 'Laser', n: n((p) => lumiereV2(p) === 'laser') },
        { href: a('lum=l2000'), label: '2 000 lumens et plus', n: n((p) => lumsV2(p).includes('l2000')) },
        { href: a('lum=l3000'), label: '3 000 lumens et plus', n: n((p) => lumsV2(p).includes('l3000')) },
      ],
    },
  ],
}
