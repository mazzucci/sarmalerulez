// Stamp every game script with one release tag, so a visitor never mixes old and new files mid-deploy.
// Run before each commit that ships: node tools/stamp.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const tag = new Date().toISOString().slice(0,16).replace(/\D/g,'')
const stamp = (file, pattern) => {
  const path = 'public/'+file, before = readFileSync(path,'utf8')
  writeFileSync(path, before.replace(pattern, (m, name) => m.replace(/\.js(\?v=\w+)?/, '.js?v='+tag)))
}
for (const file of readdirSync('public').filter(f => f.endsWith('.js'))) stamp(file, /from '\.\/([\w-]+)\.js(?:\?v=\w+)?'/g)
stamp('index.html', /src="(game)\.js(?:\?v=\w+)?"/g)
for (const page of ['reteta/index.html','calculator/index.html']) stamp(page, /src="\/(?:reteta\/|calculator\/)?([\w-]+)\.js(?:\?v=\w+)?"/g)
console.log('stamped', tag)
