import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputDir = path.join(root, 'dist')
const htmlPath = path.join(outputDir, 'index.html')
let html = await readFile(htmlPath, 'utf8')

const scriptTag = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
const styleTag = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/)

if (!scriptTag || !styleTag) {
  throw new Error('Could not find the built JavaScript and CSS assets to inline.')
}

const scriptPath = path.join(outputDir, scriptTag[1].replace(/^\.\//, '').replace(/^\//, ''))
const stylePath = path.join(outputDir, styleTag[1].replace(/^\.\//, '').replace(/^\//, ''))
const [script, styles] = await Promise.all([
  readFile(scriptPath, 'utf8'),
  readFile(stylePath, 'utf8'),
])

// Preserve the bundle's URL as the base for emitted assets after inlining.
const inlineScript = script.replaceAll('import.meta.url', `new URL(${JSON.stringify(scriptTag[1])}, document.baseURI).href`)

html = html
  .replace(scriptTag[0], () => `<script type="module">${inlineScript.replace(/<\/script/gi, match => '<' + String.fromCharCode(92) + match.slice(1))}</script>`)
  .replace(styleTag[0], () => `<style>${styles.replace(/<\/style/gi, match => '<' + String.fromCharCode(92) + match.slice(1))}</style>`)

await writeFile(htmlPath, html)
console.log('Inlined JavaScript and CSS for direct file:// viewing.')
