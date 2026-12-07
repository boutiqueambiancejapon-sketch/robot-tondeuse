/** Pages listes du gabarit A : classement (tableau + podium), collection filtrable, collection par critère, marques. */
import Link from 'next/link'
import { adresseMarque, collectionsA, marquesServies, produitsMarque } from '@/lib/ga/adresses'
import { classementA, dateReleveA, produitsA, type ProduitA } from '@/lib/ga/donnees'
import { dateFr, euros } from '@/lib/ga/format'
import { dansCollection } from '@/lib/modele/collection'
import type { SiteA } from '@/lib/ga/types'
import type { CollectionDef, FichesSite } from '@/niches/types'
import { GrilleA } from '../Carte'
import { MonLogement } from '../MonLogement'
import { NoteA } from '../Note'
import { PhotoA } from '../Photo'
import { PodiumA } from '../Podium'
import { OffresFlash } from '@/components/alertes/Alertes'

function Tete({ crumb, titre, intro, sous }: { crumb: string; titre: string; intro: string; sous?: string }) {
  return (
    <>
      <p className="crumb">
        <Link href="/">Accueil</Link> › {crumb}
      </p>
      <h1 className="h1-page">{titre}</h1>
      <p className="intro">{intro}</p>
      {sous && <p className="k">{sous}</p>}
    </>
  )
}

/** Liste notée (rang, photo, nom, chiffres, prix, note) : classements et hubs par budget. */
export function ListeNotee({ items, local = false }: { items: ProduitA[]; local?: boolean }) {
  return (
    <ol className="liste">
      {items.map((x, i) => (
        <li key={x.p.id}>
          <Link href={x.href} className="ligne">
            <span className="rank">{local ? i + 1 : x.rang}</span>
            <PhotoA src={x.p.image} nom={x.nom} marque={x.p.marque} taille={72} />
            <span className="carte-txt">
              <b>{x.nom}</b>
              <span className="meta">{[x.meta, x.p.prix_eur ? euros(x.p.prix_eur) : null].filter(Boolean).join(' · ')}</span>
            </span>
            <NoteA note={x.note.note} />
          </Link>
        </li>
      ))}
    </ol>
  )
}

export function ClassementA({ a, f, c }: { a: SiteA; f: FichesSite; c: SiteA['classements'][number] }) {
  const items = classementA(f, c.prixMax)
  const releve = dateReleveA(f)
  return (
    <main className="wrap" id="main-content">
      <Tete crumb="Classement" titre={c.titre} intro={c.intro} sous={`${items.length} robots notés${releve ? ` · prix Amazon du ${dateFr(releve)}` : ''}`} />
      <PodiumA items={items} />
      <ListeNotee items={items} />
      <p className="sub">{a.noteMethode}</p>
      <OffresFlash />
    </main>
  )
}

export function CollectionToutA({ a, f }: { a: SiteA; f: FichesSite }) {
  return (
    <main className="wrap" id="main-content">
      <Tete crumb="Par logement" titre={a.collection.titre} intro={a.collection.intro} sous={`${f.catalogue.length} robots laveurs`} />
      <MonLogement questions={a.logement} items={produitsA(f)} mode="collection" />
      <AutresCollections f={f} />
    </main>
  )
}

export function CollectionCritereA({ f, categorie, def }: { f: FichesSite; categorie: string; def: CollectionDef }) {
  const items = produitsA(f).filter((x) => x.p.categorie === categorie && dansCollection(x.p, def))
  return (
    <main className="wrap" id="main-content">
      <Tete crumb={def.label} titre={def.titre ?? def.label} intro={`${items.length} robots retenus : ${def.label.toLowerCase()}, d’après les chiffres publiés par les marques. Un robot dont la marque ne publie pas ce chiffre n’entre pas dans la liste.`} />
      <GrilleA items={items} />
      <AutresCollections f={f} sauf={def.id} />
    </main>
  )
}

function AutresCollections({ f, sauf }: { f: FichesSite; sauf?: string }) {
  return (
    <section className="sec">
      <h2>Par situation</h2>
      <ul className="puces">
        {collectionsA(f)
          .filter((c) => c.def.id !== sauf)
          .map((c) => (
            <li key={c.def.id}>
              <Link href={`/${c.categorie}/${c.def.id}`}>
                {c.def.label} <small>{c.nombre}</small>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  )
}

export function MarqueA({ a, f, id }: { a: SiteA; f: FichesSite; id: string }) {
  const m = a.marques.find((x) => x.id === id)
  if (!m) return null
  const items: ProduitA[] = produitsA(f).filter((x) => x.p.marque === m.nom)
  const prix = items.map((x) => x.p.prix_eur).filter((p): p is number => !!p)
  const sous = `${items.length} gammes${prix.length ? ` · de ${euros(Math.min(...prix))} à ${euros(Math.max(...prix))} sur Amazon` : ''}`
  return (
    <main className="wrap" id="main-content">
      <Tete crumb={m.nom} titre={`Quel robot aspirateur ${m.nom} choisir parmi ${items.length} gammes ?`} intro={m.intro} sous={sous} />
      <GrilleA items={items} />
      <AutresMarques a={a} f={f} sauf={id} />
    </main>
  )
}

export function AutresMarques({ a, f, sauf }: { a: SiteA; f: FichesSite; sauf?: string }) {
  return (
    <section className="sec">
      <h2>Les marques</h2>
      <ul className="puces">
        {marquesServies(a, f)
          .filter((m) => m.id !== sauf)
          .map((m) => (
            <li key={m.id}>
              <Link href={adresseMarque(a, m.id)}>
                {m.nom} <small>{produitsMarque(f, m.nom).length}</small>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  )
}

export function MarquesIndexA({ a, f }: { a: SiteA; f: FichesSite }) {
  return (
    <main className="wrap" id="main-content">
      <Tete crumb="Marques" titre="Marques de robots aspirateurs laveurs" intro="Les marques comparées sur le site, avec le nombre de gammes vendues sur Amazon et lues sur leurs fiches officielles." />
      <AutresMarques a={a} f={f} />
    </main>
  )
}
