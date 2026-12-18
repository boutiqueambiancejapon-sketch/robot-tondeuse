/**
 * PodiumArticle — haut des classements de Quel Robot Tondeuse (« meilleur … », « … top N ») au gabarit commun validé le 28/11/2026 :
 * les 3 premiers robots de l'article, dans l'ordre choisi par l'article, avec son étiquette (badge de l'encart).
 * Note sur 10 : celle de la fiche de la base, sinon rien. Prix : seulement un relevé daté (Cdiscount, Fnac), sinon le bouton Amazon.
 * Remplace la carte « Notre choix » sur ces pages ; le tableau des prix du bas ne change pas.
 */
import { Podium, type MarchePodium } from '@/components/v2/gabarits'
import { etiquetteCarte, slugFiche } from '@/lib/notes-fiches'
import { noteObjective } from '@/lib/note-objective'
import { offresRelevees } from '@/lib/offres-releves'
import type { ProduitCite } from '@/lib/produits-cites'
import { etatAmazon } from '@/lib/amazon-etat'
import { CATALOGUE } from '@/lib/radar-fiche'
import { amazonHref } from '@/lib/utils/affiliate'
import { aUneSourcePhoto, photoProduit } from '@/lib/server/photos-produits'

/** Classements : adresses « meilleur-… » et « …-top-N… ». */
export const estClassementArticle = (slug: string) => /^meilleur-|-top-\d/.test(slug)

const marque = (nom: string) => nom.split(' ')[0]

/** Robot de la base cité par l'encart : id de la fiche ou nom exact, jamais deviné. */
export function robotCite(p: ProduitCite) {
  const id = slugFiche(p.name)
  return CATALOGUE.find((r) => r.id === id || `${r.marque} ${r.modele}`.toLowerCase() === p.name.toLowerCase())
}

function marche(p: ProduitCite, i: number): MarchePodium {
  const robot = robotCite(p)
  const note = robot ? noteObjective(robot).note : null
  const amazon = etatAmazon(p.url, p.name)
  const amazonBas = amazon.prix ?? undefined
  const releve = offresRelevees(p.name).find((o) => o.prix !== undefined && o.date && (amazonBas === undefined || o.prix < amazonBas))
  // Premier robot : jamais « Notre choix » s'il est noté sous le seuil (même règle que la carte NotreChoix).
  const premier = etiquetteCarte(p.name)
  const label = i === 0 ? (premier === 'Notre choix' ? p.badge || premier : premier) : p.badge || `${i + 1}e de l’article`
  return {
    label,
    pourQui: p.hook ? `${p.hook.split('. ')[0].replace(/\.$/, '')}.` : undefined,
    produit: {
      id: robot?.id ?? p.name,
      nom: p.name,
      marque: marque(p.name),
      img: p.image ?? null,
      photo: p.image ? null : robot ? photoProduit(robot.id) : null,
      note,
      prix: releve?.prix ?? amazon.prix,
      prixDate: releve?.date ?? amazon.date,
    },
    offre: releve ? { marchand: releve.marchand, url: releve.url } : { marchand: 'Amazon', url: amazonHref(p.url, p.name) },
  }
}

/**
 * Un produit monte sur le podium seulement s'il a une photo : image de l'encart ou de sa fiche produit, sinon photo de la
 * base (fichier hébergé ou fiche Amazon). Consigne du propriétaire, 30/11/2026 : « aucun produit sans photo ».
 */
export function aPhotoPodium(p: ProduitCite): boolean {
  if (p.image) return true
  const r = robotCite(p)
  return r ? aUneSourcePhoto(r) : false
}

export function PodiumArticle({ produits }: { produits: ProduitCite[] }) {
  // Rang d'origine gardé : « 3e de l'article » reste vrai même si le 2e, sans photo, est retiré.
  const marches = produits.map((p, i) => ({ p, i })).filter(({ p }) => aPhotoPodium(p)).slice(0, 3).map(({ p, i }) => marche(p, i))
  return marches.length ? <Podium marches={marches} place="classement-podium" /> : null
}
