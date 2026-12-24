export const siteUrl = 'https://menempiq77.github.io/Rabi-Allah'
export const pagesBase = '/Rabi-Allah/'
export const rssUrl = `${siteUrl}/rss.xml`
export const pagePaths = {
  home: '/',
  articles: '/articles',
  videos: '/videos',
  about: '/about',
  contact: '/contact',
}

export function localePath(lang, path = '/') {
  const englishPath = `/${path.replace(/^\/+|\/+$/g, '')}`.replace(/^\/ar(?=\/|$)/, '')
  const localized = `${lang === 'ar' ? '/ar' : ''}${englishPath}`
  return localized.endsWith('/') ? localized : `${localized}/`
}

export function pageUrl(path) {
  return `${siteUrl}${path.endsWith('/') ? path : `${path}/`}`
}

export function alternatesFor(path, hasArabic = true) {
  if (!hasArabic) return []
  const english = localePath('en', path)
  return [
    { hrefLang: 'en', path: english },
    { hrefLang: 'ar', path: localePath('ar', path) },
    { hrefLang: 'x-default', path: english },
  ]
}

export function imageUrl(path) {
  if (!path) return undefined
  if (/^(https?:)?\/\//.test(path)) return path
  return `${siteUrl}/${path.replace(/^\//, '')}`
}
