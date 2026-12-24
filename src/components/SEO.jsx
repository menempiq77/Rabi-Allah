import { Helmet } from 'react-helmet-async'
import { alternatesFor, imageUrl, localePath, pageUrl } from '../lib/site'

export default function SEO({
  title,
  description,
  keywords,
  path = '/',
  lang = 'en',
  image,
  hasArabic = true,
  type = 'website',
}) {
  const url = pageUrl(localePath(lang, path))
  const socialImage = imageUrl(image || '/images/logo.png')
  const siteName = lang === 'ar' ? 'ربي الله' : 'Rabi Allah'

  return (
    <Helmet>
      <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
      <title>
        {title
          ? `${title} | ${siteName}`
          : lang === 'ar' ? siteName : 'Rabi Allah – Islamic Articles & Videos'}
      </title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title || 'Rabi Allah'} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta name="twitter:title" content={title || 'Rabi Allah'} />
      <meta name="twitter:description" content={description} />
      <meta property="og:image" content={socialImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={socialImage} />
      {alternatesFor(path, hasArabic).map(({ hrefLang, path: alternatePath }) => (
        <link
          key={hrefLang}
          rel="alternate"
          hrefLang={hrefLang}
          href={pageUrl(alternatePath)}
        />
      ))}
    </Helmet>
  )
}
