// Render the same public React pages at build time, without a runtime server.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createElement as h } from 'react'
import { renderToStaticMarkup as html } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { createServer } from 'vite'
import { origin, pages, pageTags } from '../src/metadata.js'

const template = await readFile('dist/index.html', 'utf8')
const placeholder = '<div id="root"></div>'
const title = '<title>GeoScape Analytics Lab (GSAL)</title>'
if (!template.includes(placeholder) || !template.includes(title)) {
  throw new Error('Missing HTML mount point or metadata placeholder')
}

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  for (const path of Object.keys(pages)) {
    const body = html(h(StaticRouter, { location: path }, h(App)))
    if (!/<main[^>]*>\s*<\w/.test(body)) throw new Error('Missing content for ' + path)
    const tags = pageTags(path)
    const head = [
      html(h('title', null, tags.title)),
      html(h('link', { rel: 'canonical', href: tags.url })),
      ...Object.entries(tags.meta).map(([key, content]) =>
        html(h('meta', { [key.startsWith('og:') ? 'property' : 'name']: key, content }))
      ),
    ].join('\n    ')
    const output = template.replace(title, () => head)
      .replace(placeholder, () => '<div id="root">' + body + '</div>')
    const dir = join('dist', path)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'index.html'), output)
  }
} finally {
  await vite.close()
}

const locations = Object.keys(pages).filter(path => pages[path].sitemap !== false)
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations.map(path => '  <url><loc>' + origin + path + '</loc></url>'),
  '</urlset>',
  '',
].join('\n')
await writeFile('dist/sitemap.xml', sitemap)
console.log('Rendered', Object.keys(pages).length, 'GSAL pages and', locations.length, 'sitemap entries.')
