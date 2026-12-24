import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import { articles } from './data/articles'
import { localizeArticle } from './lib/article'
import { alternatesFor, localePath, pagePaths } from './lib/site'

const pages = [
  ...Object.values(pagePaths).map((path) => ({ path })),
  ...articles.map((article) => ({ path: `/articles/${article.slug}`, article })),
]

export const routes = pages.flatMap(({ path, article }) => {
  const hasArabic = !article || Boolean(article.ar)
  const alternates = alternatesFor(path, hasArabic)
  return (hasArabic ? ['en', 'ar'] : ['en']).map((lang) => ({
    path: localePath(lang, path),
    alternates,
    lang,
    article: article && localizeArticle(article, lang),
  }))
})

export function renderPage(path) {
  const context = {}
  const basename = import.meta.env.BASE_URL
  const body = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter basename={basename} location={`${basename.replace(/\/$/, '')}${path}`}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  )
  const { helmet } = context
  return {
    body,
    htmlAttributes: helmet.htmlAttributes.toString(),
    head: [helmet.title, helmet.meta, helmet.link, helmet.script]
      .map((entry) => entry.toString())
      .join('\n'),
  }
}
