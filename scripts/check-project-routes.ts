import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { experienceRegistry } from '../src/data/projectExperiences'
import { isRequestAccessProject, routableProjects, visibleProjects } from '../src/data/projects'
import { projectRoutes } from '../src/data/projectRoutes'
import { articles, groups, guideAliases, projectArticles, resolveGuide } from '../src/pages/guidelines/content'
import { projectGuides } from '../src/pages/guidelines/projectGuides'
import { componentCatalog, componentEntries, componentReference, componentReferencePath, familySources, familyStyles } from '../src/pages/guidelines/componentCatalog'
import { componentPurposes } from '../src/pages/guidelines/componentPurposes'
import { readProjectStandard, standardPath, standardSections, starterCssPath } from '../src/pages/guidelines/standardContent'

const registrySlugs = routableProjects.map((project) => project.slug)
const routeSlugs = projectRoutes.map((route) => route.slug)
const duplicates = routeSlugs.filter((slug, index) => routeSlugs.indexOf(slug) !== index)
const missing = registrySlugs.filter((slug) => !routeSlugs.includes(slug))
const extra = routeSlugs.filter((slug) => !registrySlugs.includes(slug))

if (duplicates.length || missing.length || extra.length) {
  console.error('Project route manifest is out of sync.', { duplicates, missing, extra })
  process.exit(1)
}

console.log(`[routes] manifest matches ${registrySlugs.length} routable projects`)

const experienceSlugs = experienceRegistry.map(item => item.slug)
if (experienceSlugs.length !== routeSlugs.length || new Set(experienceSlugs).size !== experienceSlugs.length || routeSlugs.some(slug => !experienceSlugs.includes(slug))) throw new Error('Experience registry must cover all projects exactly once')
if (experienceRegistry.some(item => !item.evidence || !item.label)) throw new Error('Every experience needs evidence and a visitor task')
const implementedPublicExperiences = new Set(['/shuffle/simulation', '/typeface/workshop'])
if (experienceRegistry.some(item => item.status === 'approved' && !implementedPublicExperiences.has(item.href))) throw new Error('Approval requires an implemented public renderer, not a redirect to the same experience URL')
console.log(`[experiences] audited ${experienceSlugs.length} projects; ${experienceRegistry.filter(item => item.status === 'approved').length} approved`)

const listedSlugs = visibleProjects.map(project => project.slug)
const guideSlugs = Object.keys(projectGuides)
const missingGuides = listedSlugs.filter(slug => !guideSlugs.includes(slug))
const extraGuides = guideSlugs.filter(slug => !listedSlugs.includes(slug))
if (missingGuides.length || extraGuides.length) {
  throw new Error(`Guidelines must cover exactly the public listings. Missing: ${missingGuides.join(', ')}. Extra: ${extraGuides.join(', ')}.`)
}
if (projectArticles.length !== listedSlugs.length || groups.flatMap(group => [group.article, ...group.children]).length !== articles.size) {
  throw new Error('Guideline topic IDs must be unique and all project guides must render')
}
for (const project of visibleProjects) {
  const entry = projectGuides[project.slug]
  const evidence = articles.get(`project-${project.slug}`)?.sections.find(section => section.id === 'public-evidence')?.links
  const label = isRequestAccessProject(project) ? 'Open the public glimpse' : 'Open the case study and credits'
  if (Object.values(entry).some(text => !text.trim()) || evidence?.length !== 1 || evidence[0].label !== label || evidence[0].to !== `/${project.slug}/`) {
    throw new Error(`Guideline for ${project.slug} is missing public evidence or an authored entry`)
  }
}
for (const article of articles.values()) {
  if (new Set(article.sections.map(section => section.id)).size !== article.sections.length) throw new Error(`Duplicate guideline section in ${article.id}`)
  for (const section of article.sections) {
    for (const link of section.links || []) {
      if (!link.to.startsWith('#')) continue
      const resolved = resolveGuide(link.to)
      if (!resolved.article || (link.to.split('/').length > 2 && !resolved.section)) {
        throw new Error(`Broken guideline link from ${article.id}/${section.id}: ${link.to}`)
      }
    }
  }
}
for (const [from, to] of guideAliases) {
  const [topic, section] = to.split('/')
  const resolved = resolveGuide(`#guidelines/${from}`)
  if (resolved.article?.id !== topic || (section && resolved.section?.id !== section)) {
    throw new Error(`Moved guideline URL does not resolve correctly: ${from} → ${to}`)
  }
}
console.log(`[guidelines] verified ${listedSlugs.length} published guides and all internal topic links`)

const standardUrl = new URL(`../public${standardPath}`, import.meta.url)
const starterUrl = new URL(`../public${starterCssPath}`, import.meta.url)
const standard = readProjectStandard(readFileSync(standardUrl, 'utf8'))
const starterCss = readFileSync(starterUrl, 'utf8')
if (!standard.version || !starterCss.startsWith(`/* Designwhich.works Project Design Standard · v${standard.version}\n`)) {
  throw new Error('The web starter and project standard must use the same version')
}
if (standard.bodies.size !== standardSections.length) throw new Error('The public project standard and website sections must agree')
for (const section of standardSections) {
  const { section: webSection } = resolveGuide(`#guidelines/start-project/${section.id}`)
  const body = standard.bodies.get(section.title)
  if (!webSection || !body || ('copyLabel' in section && !/^\`\`\`text$/m.test(body))) {
    throw new Error(`Missing project standard section or template: ${section.title}`)
  }
}
const kickoff = standard.bodies.get(standardSections[0].title)
if (!kickoff?.includes(`https://designwhich.works${standardPath}`)) throw new Error('Kickoff snippet must reference the standalone project standard')
console.log(`[guidelines] verified project standard v${standard.version}, copyable templates, and web starter version`)

const catalogPath = new URL(`../public${componentReferencePath}`, import.meta.url)
if (readFileSync(catalogPath, 'utf8') !== componentReference()) {
  throw new Error('Component reference is stale. Run bun run docs:components.')
}
const sourceDirectory = new URL('../src/components/', import.meta.url)
const sourcePaths = readdirSync(sourceDirectory, { recursive: true, encoding: 'utf8' })
  .filter(path => path.endsWith('.tsx')).map(path => `src/components/${path}`)
const internalOrRestricted = new Set([
  'src/components/DraftReviewNav.tsx',
  'src/components/ExperienceReviewIndex.tsx',
  'src/components/PortfolioAnalytics.tsx',
  'src/components/ProjectReturnContext.tsx',
  'src/components/RouteSeo.tsx',
  'src/components/case-study/NdaReviewerGallery.tsx',
  'src/components/case-study/PrivatePrototypeStudy.tsx',
])
const documentedSources = Object.values(familySources).flat()
const actualPublic = sourcePaths.filter(path => !internalOrRestricted.has(path))
const undocumented = actualPublic.filter(path => !documentedSources.includes(path))
const unexpectedSources = documentedSources.filter(path => !actualPublic.includes(path))
if (undocumented.length || unexpectedSources.length || new Set(documentedSources).size !== documentedSources.length) {
  throw new Error(`Component source coverage mismatch. Missing: ${undocumented.join(', ')}. Extra or restricted: ${unexpectedSources.join(', ')}.`)
}
if (componentEntries.length !== documentedSources.length || Object.keys(componentPurposes).length !== documentedSources.length) {
  throw new Error('Each public component must have its own directory entry and purpose')
}
for (const entry of componentEntries) {
  const route = resolveGuide(`#guidelines/${entry.family}/${entry.id}`)
  if (!entry.purpose?.trim() || route.component !== entry || route.section?.id !== 'implementation') {
    throw new Error(`Missing component purpose or deep link: ${entry.path}`)
  }
}
for (const family of componentCatalog) {
  if (!resolveGuide(`#guidelines/${family.id}/preview`).section?.componentExample || !family.states.length) {
    throw new Error(`Component family is missing a demo or state guidance: ${family.id}`)
  }
  for (const path of familyStyles[family.id] || []) {
    if (!existsSync(new URL(`../${path}`, import.meta.url))) throw new Error(`Missing component stylesheet: ${path}`)
  }
}
console.log(`[guidelines] verified ${componentCatalog.length} component families and ${documentedSources.length} public component sources`)
