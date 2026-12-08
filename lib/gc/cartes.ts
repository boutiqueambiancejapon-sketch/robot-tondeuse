/**
 * lib/gc/cartes.ts — données des cartes V2 (components/gc/Carte.tsx) et du comparateur, pour les modèles notés
 * (catalogue) et pour les modèles Amazon sans note (lib/gc/autres.ts).
 */
import type { ProduitA } from '@/lib/ga/donnees'
import { euros } from '@/lib/ga/format'
import type { FichesSite } from '@/niches/types'
import type { CarteDonnees } from '@/components/gc/Carte'
import type { AutreModele } from './autres'
import { goAmazon } from './enseignes'
import { alertesOuvertes } from '@/lib/server/alertes/envoi'
import { lienAlertePrix } from '@/lib/server/alertes/produits'
import { avecPrix, budget, chez, est4k, heureFr, lumiereV2, lumsV2, lumTxt, offresV2, recul100, reculTxt, slugMarque, specsTxt, typesV2, voir } from './v2'

/** Photos d'un modèle : Amazon d'abord s'il le vend, sinon la photo du marchand (flux Awin) d'abord. */
export function photos(x: ProduitA): { src: string; source: string }[] {
  const out: { src: string; source: string }[] = []
  if (x.p.image && (x.p.imageSource ?? 'Amazon') === 'Amazon') out.push({ src: x.p.image, source: 'Amazon' })
  for (const o of x.p.offres ?? []) if (o.image && !out.some((i) => i.src === o.image)) out.push({ src: o.image, source: `${o.marchand} (flux Awin)` })
  if (!x.p.prix_eur && out.length > 1 && out[0].source === 'Amazon') out.push(out.shift()!)
  return out
}

export function carteProduit(f: FichesSite, x: ProduitA): CarteDonnees {
  const offres = offresV2(f, x.p)
  const b = avecPrix(offres)[0]
  const img = photos(x)[0] ?? null
  return {
    id: x.p.id,
    href: x.href,
    marque: x.p.marque,
    modele: x.p.modele,
    nom: x.nom,
    note: x.note.note,
    specs: specsTxt(x.p),
    recul: { txt: reculTxt(x.p), r: recul100(x.p) },
    image: img ? { src: img.src, source: img.source.split(' ')[0] } : null,
    offres,
    horsVente: x.p.horsVente,
    alerte: lienAlertePrix(x.p.id, x.href, alertesOuvertes()),
    attrs: {
      budget: budget(b?.prix ?? null),
      type: typesV2(x.p).join(' '),
      image: est4k(x.p) ? '4k' : 'hd',
      lumiere: lumiereV2(x.p),
      lum: lumsV2(x.p).join(' '),
      marque: slugMarque(x.p.marque),
      prixv: b ? String(b.prix) : '',
      note: x.note.note === null ? '' : String(x.note.note),
      lumens: typeof x.p.caracteristiques.lumens === 'number' ? String(x.p.caracteristiques.lumens) : '',
    },
  }
}

export function carteAutre(f: FichesSite, a: AutreModele): CarteDonnees {
  const h = f.heures?.Amazon
  const go = goAmazon(a.asin)
  const specs = [a.definition === 'Autre' ? 'Définition non lue' : a.definition, a.format, a.courteFocale ? 'Courte focale' : null, a.versions > 1 ? `${a.versions} versions` : null].filter(Boolean).join(' · ')
  return {
    id: a.asin,
    href: null,
    marque: a.marque,
    modele: a.nom.startsWith(a.marque) ? a.nom.slice(a.marque.length).trim() || a.nom : a.nom,
    nom: a.nom,
    specs,
    image: { src: a.image, source: 'Amazon' },
    offres: [{ marchand: 'Amazon', prix: a.prix, date: a.prix !== null ? a.date : null, go, heure: a.prix !== null && h && h.slice(0, 10) === a.date.slice(0, 10) ? heureFr(h) : null }],
    cmp: false,
    attrs: {
      budget: budget(a.prix),
      image: a.definition === '4K' ? '4k' : a.definition === 'Full HD' ? 'hd' : '',
      format: a.format === 'Portable' ? 'portable' : 'salon',
      type: a.courteFocale ? 'cf' : '',
      marque: a.marqueId,
      'nom-marque': a.marque.toLowerCase(),
      prixv: a.prix === null ? '' : String(a.prix),
      rang: a.rang === null ? '' : String(a.rang),
    },
  }
}

/** Données du comparateur (lues par Outils.tsx), seulement pour les modèles notés affichés. */
export function donneesComparateur(f: FichesSite, xs: ProduitA[]) {
  return Object.fromEntries(
    xs.map((x) => {
      const b = avecPrix(offresV2(f, x.p))[0]
      const c = x.p.caracteristiques
      const r = recul100(x.p)
      return [
        x.p.id,
        {
          nom: x.nom,
          img: photos(x)[0]?.src ?? null,
          prix: b ? `${euros(b.prix as number)} ${chez(b.marchand)}` : null,
          prixv: b?.prix ?? null,
          note: x.note.note,
          lum: lumTxt(x.p),
          lumens: typeof c.lumens === 'number' ? c.lumens : null,
          type: typeof c.type === 'string' ? c.type : '',
          recul: r ? reculTxt(x.p) : null,
          latence: typeof c.latence_ms === 'number' ? c.latence_ms : null,
          son: typeof c.son_w === 'number' ? c.son_w : null,
          url: b?.go ?? null,
          ens: b ? voir(b.marchand) : null,
        },
      ]
    }),
  )
}
