import { writeFile } from 'node:fs/promises'
import { pageUrl } from '../src/lib/site.js'
import { escapeXml, metadataDate } from './xml.mjs'

export async function generateSitemap(routes) {
  const entries = routes.map(({ path, article, alternates }) => {
    const lastmod = metadataDate(article?.modified || article?.date)
    const tags = [
      `<loc>${escapeXml(pageUrl(path))}</loc>`,
      ...(lastmod ? [`<lastmod>${lastmod}</lastmod>`] : []),
      ...alternates.map(({ hrefLang, path: alternatePath }) =>
        `<xhtml:link rel="alternate" hreflang="${hrefLang}" href="${escapeXml(pageUrl(alternatePath))}" />`,
      ),
    ]
    return `  <url>\n    ${tags.join('\n    ')}\n  </url>`
  })
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`)
}
