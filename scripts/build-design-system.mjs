import { execFileSync } from 'node:child_process'
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const name = 'designwhich-design-system'
const root = fileURLToPath(new URL('../', import.meta.url))
const publicGuides = join(root, 'public/guidelines')
const downloads = join(publicGuides, 'downloads')
const preview = join(publicGuides, 'try')
const temporary = mkdtempSync(join(tmpdir(), 'designwhich-library-'))
const packagePath = join(temporary, name)
const handoffName = 'designwhich-handoff'
const handoffPath = join(temporary, handoffName)

function writeArchive(from, parent, destination) {
  const archive = join(temporary, destination)
  execFileSync('zip', ['-q', '-X', '-r', archive, from], { cwd: parent })
  copyFileSync(archive, join(downloads, destination))
}

try {
  const releaseFiles = [
    'LICENSE', 'README.md', 'package.json',
    'src/components.css', 'src/interactions.js',
    'demo/index.html', 'demo/demo.css', 'demo/demo.js',
    `skills/${name}/SKILL.md`,
  ]
  for (const file of releaseFiles) {
    const destination = join(packagePath, file)
    mkdirSync(dirname(destination), { recursive: true })
    copyFileSync(join(root, 'design-system', file), destination)
  }
  copyFileSync(join(publicGuides, 'web-tokens.css'), join(packagePath, 'src/tokens.css'))

  cpSync(join(root, 'design-system/examples/handoff'), join(packagePath, 'handoff'), { recursive: true })

  const docs = join(packagePath, 'docs')
  const skillParent = join(packagePath, 'skills')
  const references = join(skillParent, name, 'references')
  mkdirSync(docs, { recursive: true })
  mkdirSync(references, { recursive: true })
  copyFileSync(join(packagePath, 'LICENSE'), join(skillParent, name, 'LICENSE'))
  for (const filename of ['standard.md', 'components.md']) {
    const source = join(publicGuides, filename)
    copyFileSync(source, join(docs, filename))
    copyFileSync(source, join(references, filename))
  }

  // Keep the portable and hosted versions byte-for-byte aligned.
  mkdirSync(downloads, { recursive: true })
  mkdirSync(preview, { recursive: true })
  for (const folder of ['demo', 'src', 'docs', 'skills', 'handoff']) {
    cpSync(join(packagePath, folder), join(preview, folder), { recursive: true })
  }
  mkdirSync(handoffPath)
  for (const folder of ['src', 'handoff']) {
    cpSync(join(packagePath, folder), join(handoffPath, folder), { recursive: true })
  }
  copyFileSync(join(packagePath, 'LICENSE'), join(handoffPath, 'LICENSE'))
  copyFileSync(join(packagePath, 'handoff/README.md'), join(handoffPath, 'README.md'))
  writeArchive(handoffName, temporary, 'designwhich-handoff-starter.zip')

  writeArchive(name, temporary, 'designwhich-web-library.zip')
  writeArchive(name, skillParent, 'designwhich-design-system-skill.zip')

  if (process.argv[2]) {
    const exportLocation = resolve(process.argv[2], name)
    cpSync(packagePath, exportLocation, { recursive: true, force: false, errorOnExist: true })
    console.log(`[design system] exported ${exportLocation}`)
  }
  console.log('[design system] prepared the hosted examples, web and Handoff starter ZIPs, and Codex skill ZIP')
} finally {
  rmSync(temporary, { recursive: true, force: true })
}
