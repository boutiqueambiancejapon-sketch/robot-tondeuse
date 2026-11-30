import { execFileSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'

// Panne du 30/11/2026 : scripts/seo/inspect.ts refusé par Node (ERR_IMPORT_ATTRIBUTE_MISSING sur catalogue.json).
describe('scripts/lib/ts-register.mjs', () => {
  it('charge un fichier JSON importé sans attribut depuis un script TypeScript', () => {
    const out = execFileSync('node', ['--import', './scripts/lib/ts-register.mjs', 'tests/fixtures/import-json.ts'], { encoding: 'utf8' })
    expect(out.trim()).toMatch(/^(liste|object)$/)
  })
})
