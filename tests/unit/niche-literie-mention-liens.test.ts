/** Mention sous les boutons d'achat (literie, 10/12/2026) : jamais « aucune commission » à côté d'un lien partenaire. */
import { describe, expect, it } from 'vitest'
import { profil } from '@/niches/literie/profil'
import { MARCHANDS } from '@/niches/literie/marchands'

const mention = (ms: string[]) => (typeof profil.mentionLiens === 'function' ? profil.mentionLiens(ms) : profil.mentionLiens)

describe('mention des liens marchands', () => {
  it('dit « commission » dès qu’un marchand affiché a un lien partenaire', () => {
    for (const m of MARCHANDS.filter((x) => x.affilie)) {
      expect(mention([m.nom])).toMatch(/commission/)
      expect(mention([m.nom])).not.toMatch(/aucune commission/)
      expect(mention([m.nom, 'Tediber'])).toContain(m.nom)
    }
  })
  it('dit « aucune commission » seulement sans marchand partenaire', () => {
    const simples = MARCHANDS.filter((x) => !x.affilie).map((x) => x.nom)
    expect(mention(simples)).toMatch(/aucune commission/)
  })
})
