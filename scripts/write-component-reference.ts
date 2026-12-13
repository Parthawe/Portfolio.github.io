import { writeFileSync } from 'node:fs'
import { componentReference, componentReferencePath } from '../src/pages/guidelines/componentCatalog'

writeFileSync(new URL(`../public${componentReferencePath}`, import.meta.url), componentReference())
console.log(`[guidelines] wrote ${componentReferencePath}`)
