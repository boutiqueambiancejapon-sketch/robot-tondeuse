/**
 * Alerte prix sur toutes les fiches (demande du propriétaire, 11/12/2026) : seuil proposé à −10 % et modifiable,
 * réassurance sous le bouton, lien d'arrêt dès la confirmation, cible « marque » pour les pages Promo + marque.
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AlerteForm, RASSURANCE } from '@/components/alertes/AlerteForm'
import { cibleContient, cibleMarque, doitAlerter, marqueDe, seuilDe, seuilPropose } from '@/lib/alertes/regles'
import { emailConfirmation } from '@/lib/alertes/textes'

const e = { expediteur: 'Site essai', adresse: 'bonjour@exemple.fr', listeBrevo: 1, lettre: null, rythme: 'une fois par mois au plus', produit: 'produit', produits: 'produits', genre: 'm' as const }

describe('alerte prix des fiches', () => {
  it('propose 10 % sous le prix du jour, en euros entiers, et le serveur accepte ce montant', () => {
    expect(seuilPropose(1299)).toBe(1169)
    expect(seuilPropose(89.9)).toBe(80)
    expect(seuilDe('choisi', 1299, seuilPropose(1299))).toBe(1169)
    expect(doitAlerter({ choix: 'choisi', seuil: 1169 }, 1169)).toBe(true)
    expect(doitAlerter({ choix: 'choisi', seuil: 1169 }, 1170)).toBe(false)
  })

  it('le formulaire affiche le montant proposé, modifiable, et la phrase de réassurance', () => {
    render(<AlerteForm outil="alerte-prix" cible="x" site="Site essai" lettre={null} bouton="Créer l’alerte prix" prix={1299} />)
    expect(screen.getByText('Prévenez-moi quand le prix passe sous')).toBeTruthy()
    const champ = screen.getByDisplayValue('1169') as HTMLInputElement
    expect(champ.readOnly).toBe(false)
    expect(screen.getByText(RASSURANCE)).toBeTruthy()
    expect(RASSURANCE).toMatch(/double confirmation/i)
    expect(RASSURANCE).toMatch(/un clic/)
    expect(RASSURANCE).toMatch(/rien d’autre/)
  })

  it('l’e-mail de confirmation d’une alerte porte déjà son lien d’arrêt', () => {
    const m = emailConfirmation(e, 'être prévenu', 'https://x/api/alerte/confirmer?j=a', 'https://x/api/alerte/stop?j=a')
    expect(m.html).toContain('https://x/api/alerte/stop?j=a')
    expect(m.texte).toContain('https://x/api/alerte/stop?j=a')
    expect(emailConfirmation(e, 'recevoir le comparatif', 'https://x/c').html).not.toContain('/stop')
  })

  it('cible marque : même marque sans casse ni accents, jamais une autre', () => {
    const c = cibleMarque('Épéda')
    expect(marqueDe(c)).toBe('Épéda')
    expect(cibleContient(c, { id: 'a', categorie: 'matelas', marque: 'EPEDA' })).toBe(true)
    expect(cibleContient(c, { id: 'a', categorie: 'matelas', marque: 'Emma' })).toBe(false)
    expect(cibleContient(c, { id: 'a', categorie: 'matelas' })).toBe(false)
    expect(cibleContient('tout', { id: 'a', categorie: 'matelas', marque: 'Emma' })).toBe(true)
  })

  it('garde-fou : les fiches des gabarits A et C posent l’alerte prix', () => {
    expect(readFileSync('components/ga/pages/Fiche.tsx', 'utf8')).toContain('<AlertePrix')
    // Gabarit C : en fenêtre (retour du propriétaire, 11/12/2026), ouverte par des boutons, jamais par une ancre qui fait défiler.
    const c = readFileSync('components/gc/pages/Fiche.tsx', 'utf8') + readFileSync('components/gc/pages/FicheAchat.tsx', 'utf8')
    expect(c).toContain('<FicheAlerte')
    expect(c).toContain('data-ouvre-alerte')
    expect(c).not.toMatch(/href="#alerte/)
    const m = readFileSync('components/gc/AlerteModale.tsx', 'utf8')
    // showModal : Échap et fond inerte natifs ; boucle de Tab ; clic sur le fond.
    for (const x of ['showModal', "'Tab'", 'e.target === e.currentTarget']) expect(m, x).toContain(x)
  })
  it('garde-fou : Quel Robot Tondeuse ouvre la même fenêtre sur ses avis, ses encarts et sa barre collante (11/12/2026)', () => {
    const page = readFileSync('app/(site)/[article]/page.tsx', 'utf8')
    const avis = readFileSync('components/v2/avis-base/AvisBase.tsx', 'utf8')
    for (const f of [page, avis]) {
      expect(f).toContain('<FenetreAlerteQrt')
      expect(f).toContain('<BoutonAlerteAvis')
      expect(f).not.toContain('<AlertePrix ')
    }
    expect(readFileSync('components/blog/StickyCTA.tsx', 'utf8')).toContain('data-ouvre-alerte')
    expect(readFileSync('components/blog/ProductCTA.tsx', 'utf8')).toContain('<BoutonAlerteCarte')
    // Une fenêtre par robot : chacune répond à sa clé (data-cle), la principale garde id="alerte-prix".
    const m = readFileSync('components/gc/AlerteModale.tsx', 'utf8')
    expect(m).toContain('data-cle={cle}')
    expect(m).toContain('`${ANCRE}-${cle}`')
  })
})
