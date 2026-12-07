import '@testing-library/jest-dom'
import { vi } from 'vitest'

// next/font/google ne fonctionne pas dans jsdom — mock complet
vi.mock('next/font/google', () => ({
  Space_Grotesk: () => ({ variable: '--next-font-primary', className: '' }),
  Syne: () => ({ variable: '--next-font-display', className: '' }),
  JetBrains_Mono: () => ({ variable: '--next-font-mono', className: '' }),
}))

// next/navigation — mock minimal pour les composants qui l'utilisent
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

// Heure de référence du catalogue pendant les tests (garde-fous, 07/12/2026) : 1 h après le plus récent relevé Amazon des
// niches. Les prix Amazon expirent 24 h après leur relevé (lib/ga/amazon.ts) ; sans cela, les tests qui lisent le catalogue
// du jour échouent selon l'heure et bloqueraient une mise en ligne saine (scripts/usine/pre-deploy.sh). Lu par
// maintenantCatalogue() ; le site servi garde l'heure réelle.
{
  const fs = await import('fs')
  const releves = ['robot-aspirateur', 'videoprojecteur']
    .map((n) => { try { return Date.parse(JSON.parse(fs.readFileSync(`niches/${n}/amazon.json`, 'utf8')).releve) } catch { return NaN } })
    .filter((t) => Number.isFinite(t))
  if (releves.length) process.env.CATALOGUE_MAINTENANT = String(Math.max(...releves) + 3600 * 1000)
}
