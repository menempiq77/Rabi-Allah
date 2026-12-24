import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { generateRss } from './generate-rss.mjs'
import { generateSitemap } from './generate-sitemap.mjs'

const headMarker = /<!--page-head-->[\s\S]*?<!--\/page-head-->/
const rootMarker = '<div id="root"></div>'

try {
  const { renderPage, routes } = await import('../dist-ssr/entry-server.js')
  const template = await readFile('dist/index.html', 'utf8')
  if (!headMarker.test(template) || !template.includes(rootMarker)) {
    throw new Error('Prerender template is missing its head or root marker')
  }
  for (const { path } of routes) {
    const { body, head, htmlAttributes } = renderPage(path)
    const html = template
      .replace('<html lang="en">', () => `<html ${htmlAttributes}>`)
      .replace(headMarker, () => head)
      .replace(rootMarker, () => `<div id="root">${body}</div>`)
    const dir = join('dist', path)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'index.html'), html)
  }
  const fallback = template.replace(headMarker, '<title>Rabi Allah</title><meta name="robots" content="noindex">')
  await Promise.all([
    generateSitemap(routes),
    generateRss(routes),
    writeFile('dist/404.html', fallback),
  ])
  console.log(`Prerendered ${routes.length} routes; generated sitemap.xml and rss.xml.`)
} finally {
  await rm('dist-ssr', { recursive: true, force: true })
}
