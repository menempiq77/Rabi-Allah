export const analyticsOrigin = 'https://rabiallah-islamic.goatcounter.com'

export function trackingPath(pathname) {
  return `${import.meta.env.BASE_URL}${pathname.replace(/^\/+/, '')}`
    .replace(/\/index\.html$/, '/')
    .replace(/\/+$/, '') + '/'
}
