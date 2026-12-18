import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: { alias: { '@site-actif/menu': fileURLToPath(new URL(`./niches/${process.env.NEXT_PUBLIC_SITE || 'robot-tondeuse'}/menu.ts`, import.meta.url)), 'server-only': fileURLToPath(new URL('./tests/stubs/server-only.ts', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    // Les tests dessinent les fiches de TOUS les sites avec QRT comme site actif : le gabarit C de QRT (allumé par défaut
    // depuis le 18/12/2026) y déteindrait sur les autres sites. En production chaque site se construit seul.
    env: { NEXT_PUBLIC_QRT_GC: process.env.NEXT_PUBLIC_QRT_GC ?? '0' },
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', '.next', 'tests/e2e'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['lib/**', 'utils/**', 'hooks/**'],
    },
  },
})
