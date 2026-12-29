import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import JsonLd from '../components/JsonLd'
import SocialLinks from '../components/SocialLinks'
import TopicTabs from '../components/TopicTabs'
import ViewCount from '../components/ViewCount'
import { socialUrls } from '../data/socialLinks'
import { articles } from '../data/articles'
import { asset } from '../lib/asset'
import { localizeArticle } from '../lib/article'
import { articleTopicPath, articleTopics, matchesArticleTopic } from '../lib/articleTopics'
import { localePath, useLang, useT } from '../i18n'
import { imageUrl, pageUrl } from '../lib/site'

function storyPath(lang, slug) {
  return localePath(lang, `/articles/${slug}`)
}

function StoryImage({ article, lead = false }) {
  return (
    <img
      src={asset(article.image)}
      alt=""
      loading={lead ? 'eager' : 'lazy'}
      fetchpriority={lead ? 'high' : undefined}
      decoding="async"
      width="640"
      height="360"
      className="aspect-video w-full rounded-md bg-primary-100 object-cover"
    />
  )
}

export default function Home() {
  const lang = useLang()
  const t = useT()
  const stories = articles.filter((article) => lang !== 'ar' || article.ar)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const [featured, ...latest] = stories.slice(0, 6).map((article) => localizeArticle(article, lang))
  const used = new Set([featured, ...latest].filter(Boolean).map(({ slug }) => slug))
  const sections = articleTopics.map((topic) => {
    const entries = stories.filter((article) => !used.has(article.slug) && matchesArticleTopic(article, topic)).slice(0, 3)
    entries.forEach(({ slug }) => used.add(slug))
    return { topic, entries }
  }).filter(({ entries }) => entries.length)
  const topics = articleTopics.filter((topic) => stories.some((article) => matchesArticleTopic(article, topic)))
  const formattedDate = featured?.date && new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(featured.date))
  const wordCount = featured?.blocks?.reduce((count, { text }) => count + text.trim().split(/\s+/).length, 0)
  const readingTime = wordCount && new Intl.NumberFormat(lang).format(Math.ceil(wordCount / 200))

  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rabi Allah',
    url: pageUrl('/'),
    logo: imageUrl('/images/logo.png'),
    description: t('home.seoDescription'),
    sameAs: socialUrls,
  }
  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rabi Allah',
    url: pageUrl('/'),
    inLanguage: ['en', 'ar'],
    publisher: { '@type': 'Organization', name: 'Rabi Allah' },
  }

  return (
    <>
      <SEO
        title={t('home.seoTitle')}
        description={t('home.seoDescription')}
        keywords={t('home.seoKeywords')}
        path="/"
        lang={lang}
      />
      <JsonLd data={organizationData} />
      <JsonLd data={websiteData} />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <TopicTabs topics={topics} />
          {featured ? (
            <div className="grid gap-5 pt-4 md:grid-cols-3 md:gap-6 md:pt-6 lg:gap-8">
              <article aria-labelledby="lead-headline" className="min-w-0 md:col-span-2">
                <Link to={storyPath(lang, featured.slug)} className="group grid grid-cols-[minmax(0,1fr)_32%] items-start gap-3 sm:block">
                  <div className="col-start-2 row-start-1 sm:mb-2">
                    <StoryImage article={featured} lead />
                  </div>
                  <div className="col-start-1 row-start-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
                      <span className="rounded bg-primary-100 px-2 py-1 text-primary-900">{t('home.leadStory')}</span>
                      {featured.category && <span className="text-primary-800">{featured.category}</span>}
                    </div>
                    <h1 id="lead-headline" className="mt-1.5 text-2xl leading-tight text-slate-950 group-hover:text-primary-800 sm:text-3xl lg:text-4xl">
                      {featured.title}
                    </h1>
                  </div>
                </Link>
                <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-slate-700 sm:text-base">{featured.excerpt}</p>
                <div className="mt-2 flex items-center gap-x-2 text-xs text-slate-600">
                  {formattedDate && <time dateTime={featured.date}>{formattedDate}</time>}
                  {formattedDate && readingTime ? <span aria-hidden="true">·</span> : null}
                  {readingTime ? <span>{t('home.readingTime', { minutes: readingTime })}</span> : null}
                  <ViewCount slug={featured.slug} />
                </div>
              </article>
              {latest.length > 0 && (
                <section aria-labelledby="latest-stories" className="min-w-0 md:border-s md:border-slate-200 md:ps-6 lg:ps-8">
                  <div className="flex items-baseline justify-between gap-3 border-t-2 border-primary-800 pt-2">
                    <h2 id="latest-stories" className="text-lg text-slate-950 sm:text-2xl">{t('home.latestStories')}</h2>
                    <Link to={articleTopicPath(lang)} className="shrink-0 text-xs font-semibold text-primary-800 hover:underline">
                      {t('topics.all')}
                    </Link>
                  </div>
                  <ul className="mt-1 divide-y divide-slate-200">
                    {latest.map((article) => (
                      <li key={article.slug}>
                        <Link to={storyPath(lang, article.slug)} className="group block py-2.5 md:py-3">
                          <div className="flex items-center justify-between gap-2">
                            {article.category && <span className="text-xs font-semibold leading-tight text-primary-800">{article.category}</span>}
                            <ViewCount slug={article.slug} />
                          </div>
                          <h3 className="mt-0.5 text-sm font-bold leading-snug text-slate-950 group-hover:text-primary-800 sm:text-base lg:text-lg">
                            {article.title}
                          </h3>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          ) : <h1 className="mt-5 text-3xl">{t('nav.siteName')}</h1>}
          {sections.map(({ topic, entries }) => {
            const title = t(`topics.${topic.id}`)
            return (
              <section key={topic.id} aria-labelledby={`desk-${topic.id}`} className="mt-8 border-t-2 border-primary-800 pt-3 sm:mt-10">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 id={`desk-${topic.id}`} className="text-2xl text-slate-950">{title}</h2>
                  <Link to={articleTopicPath(lang, topic.id)} className="text-sm font-semibold text-primary-800 hover:underline">
                    {t('topics.viewAll', { topic: title })}
                  </Link>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {entries.map((article) => {
                    const content = localizeArticle(article, lang)
                    return (
                      <article key={article.slug}>
                        <Link to={storyPath(lang, article.slug)} className="group block">
                          <StoryImage article={content} />
                          <h3 className="mt-2 text-lg leading-snug text-slate-950 group-hover:text-primary-800">{content.title}</h3>
                        </Link>
                        <div className="mt-1 flex items-start gap-2">
                          <p className="min-w-0 flex-1 line-clamp-2 text-sm leading-snug text-slate-700">{content.excerpt}</p>
                          <ViewCount slug={article.slug} />
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            )
          })}
          <section aria-labelledby="home-follow" className="mt-8 border-t border-slate-200 pt-4 sm:mt-10">
            <h2 id="home-follow" className="text-lg text-slate-950">{t('footer.followUs')}</h2>
            <SocialLinks className="mt-2" />
          </section>
        </div>
      </div>
    </>
  )
}
