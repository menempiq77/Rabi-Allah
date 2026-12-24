import { writeFile } from 'node:fs/promises'
import { pageUrl, rssUrl } from '../src/lib/site.js'
import { escapeXml, metadataDate } from './xml.mjs'

export async function generateRss(routes) {
  const entries = routes
    .filter(({ article }) => article)
    .map((entry) => ({ ...entry, date: metadataDate(entry.article.date) }))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .map(({ path, lang, article, date }) => {
      const url = escapeXml(pageUrl(path))
      return `    <item xml:lang="${lang}">
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(article.excerpt)}</description>
${date ? `      <pubDate>${new Date(date).toUTCString()}</pubDate>\n` : ''}    </item>`
    })
  await writeFile('dist/rss.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Rabi Allah – Islamic Articles &amp; Videos / ربي الله</title>
    <link>${pageUrl('/')}</link>
    <atom:link href="${rssUrl}" rel="self" type="application/rss+xml" />
    <description>Islamic articles and videos in English and Arabic. مقالات وفيديوهات إسلامية بالعربية والإنجليزية.</description>
${entries.join('\n')}
  </channel>
</rss>
`)
}
