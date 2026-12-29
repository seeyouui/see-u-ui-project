import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const { custom } = JSON.parse(read('pages.json')).easycom
const rules = Object.entries(custom).map(([pattern, path]) => [new RegExp(pattern), path])
const manifest = require.resolve('see-u-ui/package.json')
const pkg = require(manifest)
const packageRoot = dirname(manifest)
const root = join(packageRoot, 'src/components')
const checkDeclaration = path => {
  assert.ok(path && path.endsWith('.d.ts'), 'Expected a declaration path')
  assert.ok(readFileSync(join(packageRoot, path), 'utf8').trim(), 'Empty declaration: ' + path)
}
checkDeclaration(pkg.types)
const entry = pkg.exports?.['.']?.types
if (entry && entry !== pkg.types) checkDeclaration(entry)
const componentTypes = pkg.exports?.['./src/components/*.vue']?.types

// Resolve the first matching rule just as easycom does. A generic rule placed
// before a nested child silently sends that child to the wrong directory.
const components = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.vue'))
assert.ok(components.length, 'No component sources found')
for (const file of components) {
  const path = file.replaceAll('\\', '/')
  const tag = path.split('/').pop().slice(0, -4)
  const match = rules.find(([pattern]) => pattern.test(tag))
  assert.ok(match, 'Missing easycom rule for ' + tag)
  const [pattern, replacement] = match
  const resolved = tag.replace(pattern, replacement)
  assert.equal(resolved, 'see-u-ui/src/components/' + path, tag)
  assert.equal(require.resolve(resolved), join(root, file), tag)
  if (componentTypes) checkDeclaration(componentTypes.replace('*', path.slice(0, -4)))
}

const theme = /@(?:import|use)\s+['"]see-u-ui\/(?:src\/)?theme\.scss['"]/g
assert.equal(read('App.vue').match(theme)?.length, 1, 'Load the global theme once in App.vue')
assert.doesNotMatch(read('uni.scss'), theme, 'Keep the global theme out of component styles')
console.log('see-u-ui', pkg.version, 'verified', components.length, 'easycom paths, declared type entries and one global theme')
