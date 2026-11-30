// Fixture of tests/unit/ts-loader-json.test.ts: a JSON import without `with { type: 'json' }`, like lib/modele does.
import catalogue from '../../niches/_modele/catalogue.json'

console.log(Array.isArray(catalogue) ? 'liste' : typeof catalogue)
