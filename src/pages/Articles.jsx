import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import JsonLd from '../components/JsonLd'
import TopicTabs from '../components/TopicTabs'
import ViewCount from '../components/ViewCount'
import { articles } from '../data/articles'
import { asset } from '../lib/asset'
import { localizeArticle } from '../lib/article'
import { articleTopics, matchesArticleTopic, useArticleCategory } from '../lib/articleTopics'
import { localePath, useLang, useT } from '../i18n'
import { imageUrl, pagePaths, pageUrl } from '../lib/site'

export default function Articles({ videoOnly = false }) {
  const lang = useLang()
  const t = useT()
  const category = useArticleCategory()
  const path = videoOnly ? pagePaths.videos : pagePaths.articles
  const localized = articles.filter((article) => lang !== 'ar' || article.ar)
  const topics = videoOnly ? [] : articleTopics.filter((topic) => localized.some((article) => matchesArticleTopic(article, topic)))
  const activeTopic = topics.find(({ id }) => id === category)
  const listedArticles = localized.filter((article) => videoOnly
    ? article.video
    : !activeTopic || matchesArticleTopic(article, activeTopic))
  const title = videoOnly ? t('videos.title') : activeTopic ? t(`topics.${activeTopic.id}`) : t('topics.all')
  const description = videoOnly ? t('videos.description') : t('articles.heroDescription')
  const articlesData = {
    '@context': 'https://schema.org',
    '@type': videoOnly ? 'CollectionPage' : 'Blog',
    name: videoOnly ? title : t('articles.blogName'),
    url: pageUrl(localePath(lang, path)),
    inLanguage: lang,
    blogPost: videoOnly ? undefined : listedArticles.map((article) => {
      const content = localizeArticle(article, lang)
      return {
        '@type': 'BlogPosting',
        headline: content.title,
        description: content.excerpt,
        image: imageUrl(content.image),
        inLanguage: lang,
        url: pageUrl(localePath(lang, `/articles/${article.slug}`)),
        author: { '@type': 'Organization', name: 'Rabi Allah' },
        publisher: {
          '@type': 'Organization',
          name: 'Rabi Allah',
        },
      }
    }),
  }
  return (
    <>
      <SEO
        title={videoOnly ? title : t('articles.seoTitle')}
        description={videoOnly ? description : t('articles.seoDescription')}
        keywords={videoOnly ? undefined : t('articles.seoKeywords')}
        path={path}
        lang={lang}
      />
      <JsonLd data={articlesData} />
      {videoOnly && (
        <div className="relative overflow-hidden py-24 text-center text-white">
          <img
            src={asset('/images/al-azhar.jpg')}
            alt={t('articles.imageAlt')}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-950/90" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-serif">{title}</h1>
            <p className="mt-4 text-lg text-primary-100">{description}</p>
          </div>
        </div>
      )}
      <section className={`mx-auto px-4 sm:px-6 lg:px-8 ${videoOnly ? 'max-w-6xl py-20' : 'max-w-7xl pb-12'}`}>
        {!videoOnly && (
          <>
            <TopicTabs topics={topics} current={activeTopic?.id || 'all'} />
            <h1 className="mb-5 mt-4 text-3xl text-slate-950 sm:text-4xl">{title}</h1>
          </>
        )}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {listedArticles.map((article) => {
            const content = localizeArticle(article, lang)
            return (
              <Link
                key={article.slug}
                to={localePath(lang, `/articles/${article.slug}`)}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg transition hover:shadow-xl"
              >
                  <div className={`relative overflow-hidden ${videoOnly ? 'h-48' : 'aspect-video'}`}>
                  <img
                    src={asset(article.image)}
                    alt={content.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-primary-950/0 transition group-hover:bg-primary-950/30">
                    <span className="flex translate-y-4 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-800 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                      {t('articles.readMore')}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-700">
                    <span className="flex flex-1 flex-wrap items-center gap-2">
                      {content.category && <span>{content.category}</span>}
                      {content.video && (
                        <span className="rounded-full bg-gold-100 px-2 py-1 text-gold-800">
                          {t('articles.watch')}
                        </span>
                      )}
                    </span>
                    <ViewCount slug={article.slug} />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 transition group-hover:text-primary-700">
                    {content.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm text-slate-600">{content.excerpt}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
