/**
 * Maillage des hubs par budget (propriétaire, 06/12/2026) : bloc « Autres <produits> à moins de X € » de la
 * fiche (palier indexable juste au-dessus du prix du jour) et liste des paliers sous le classement et sur chaque hub.
 */
import Link from 'next/link'
import { euros } from '@/lib/ga/format'
import type { ProduitA } from '@/lib/ga/donnees'
import { budgetAuDessus, budgetsIndexables, budgetsServis, notesUsage } from '@/lib/gc/donnees'
import type { SiteC } from '@/lib/gc/types'
import { prixV2 } from '@/lib/gc/v2'
import { valeurAtout } from '@/lib/budgets'
import { noteFr } from '@/lib/note-objective'
import type { FichesSite } from '@/niches/types'
import { Mini } from './Mini'
import { insecables } from '@/lib/gc/insecables'

/** 3 autres modèles notés du palier, les mieux notés d'abord, et le lien vers le hub. */
export function BudgetFiche({ c, f, x }: { c: SiteC; f: FichesSite; x: ProduitA }) {
  const u = budgetAuDessus(c, f, prixV2(f, x.p))
  if (!u) return null
  const tous = notesUsage(f, u).filter((y) => y.p.id !== x.p.id)
  if (!tous.length) return null
  const top = [...tous].sort((a, b) => b.note.note! - a.note.note!).slice(0, 3)
  return (
    <section className="sect">
      <h2>{`Autres ${c.produit[1]} à moins de ${euros(u.budget!)}`}</h2>
      {top.map((y) => (
        <Mini key={y.p.id} f={f} y={y} motif={[`${noteFr(y.note.note!)}/10`, ...(c.budgets?.atouts ?? []).slice(0, 1).map((a) => valeurAtout(a, { id: y.p.id, nom: y.nom, note: y.note.note, prix: null, valeurs: y.p.caracteristiques }))].filter(Boolean).join(' · ')} />
      ))}
      <p className="marge">
        <Link className="btn btn-ligne" href={`/${u.slug}`}>
          {`Les ${notesUsage(f, u).length} modèles notés à moins de ${euros(u.budget!)}`}
        </Link>
      </p>
    </section>
  )
}

/** Liste des paliers : indexables seulement sous le classement ; tous les paliers servis sur un hub budget. */
export function LiensBudgets({ c, f, sauf, titre }: { c: SiteC; f: FichesSite; sauf?: string; titre: string }) {
  const liste = (sauf ? budgetsServis(c, f) : budgetsIndexables(c, f)).filter((u) => u.slug !== sauf)
  if (liste.length < 2) return null
  return (
    <section className="sect">
      <h2>{insecables(titre)}</h2>
      <ul className="marge puces grille">
        {liste.map((u) => {
          const n = notesUsage(f, u).length
          return (
            <li key={u.slug}>
              <Link href={`/${u.slug}`}>{`${c.produit[0].charAt(0).toUpperCase()}${c.produit[0].slice(1)} ${u.court.toLowerCase()}`}</Link>
              {n ? ` : ${n} modèle${n > 1 ? 's' : ''} noté${n > 1 ? 's' : ''}` : ' : modèles Amazon sans note'}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
