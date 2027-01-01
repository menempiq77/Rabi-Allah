import { useParams, Link, Navigate } from 'react-router-dom'
import SEO from '../components/SEO'
import JsonLd from '../components/JsonLd'
import SocialLinks from '../components/SocialLinks'
import ViewCount from '../components/ViewCount'
import YouTubeFacade from '../components/YouTubeFacade'
import { ArrowLeft, Youtube } from 'lucide-react'
import { articles } from '../data/articles'
import { asset } from '../lib/asset'
import { localizeArticle } from '../lib/article'
import { localePath, useLang, useT } from '../i18n'
import { imageUrl, pageUrl } from '../lib/site'
import { articleReferences } from '../data/articleReferences'

function durationToIso8601(seconds) {
  if (!seconds) return undefined
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainder = seconds % 60
  return `PT${hours ? `${hours}H` : ''}${minutes ? `${minutes}M` : ''}${remainder ? `${remainder}S` : ''}`
}

export default function ArticleDetail() {
  const { slug } = useParams()
  const lang = useLang()
  const t = useT()
  const isArabic = lang === 'ar'
  const article = articles.find((item) => item.slug === slug)
  if (!article)
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t('articleDetail.notFound')}</h2>
        <Link
          to={localePath(lang, '/articles')}
          className="mt-4 inline-flex items-center text-primary-700 hover:underline"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('articleDetail.backToArticles')}
        </Link>
      </div>
    )
  if (isArabic && !article.ar)
    return <Navigate to={localePath('en', `/articles/${slug}`)} replace />
  const content = localizeArticle(article, lang)
  const hasArabic = Boolean(article.ar)
  const Icon = article.icon
  const path = `/articles/${article.slug}`
  const formattedDate = article.date
    ? new Date(article.date).toLocaleDateString(isArabic ? 'ar-EG' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : null
  const image = imageUrl(content.image)
  const currentPath = localePath(lang, path)
  const canonical = pageUrl(currentPath)
  const headings = content.blocks.flatMap((block, index) =>
    block.type === 'h' ? [{ id: `section-${index + 1}`, title: block.text }] : [],
  )
  const listItems = content.blocks.filter((block) => block.type === 'li').map((block) => block.text)
  const takeaways = content.takeaways || (listItems.length
    ? listItems.slice(0, 3)
    : content.faq?.length ? content.faq.slice(0, 2).map(({ a }) => a) : [content.answer || content.excerpt])
  const references = articleReferences(article.slug, lang)
  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug && (!isArabic || item.ar))
    .slice(0, 3)
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: content.title,
    alternativeHeadline: content.metaTitle,
    description: content.answer || content.excerpt,
    keywords: content.keywords,
    image,
    url: canonical,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    datePublished: article.date,
    dateModified: article.modified,
    inLanguage: lang,
    author: { '@type': 'Organization', name: 'Rabi Allah' },
    publisher: {
      '@type': 'Organization',
      name: 'Rabi Allah',
      logo: imageUrl('/images/logo.png'),
    },
  }
  const videoSchema = article.video
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: content.title,
        description: content.answer || content.excerpt,
        thumbnailUrl: imageUrl(article.videoPoster) || `https://i.ytimg.com/vi/${article.video}/hqdefault.jpg`,
        uploadDate: article.videoUploadDate,
        duration: durationToIso8601(article.videoDuration),
        embedUrl: `https://www.youtube-nocookie.com/embed/${article.video}`,
        inLanguage: lang,
      }
    : null
  const faqSchema = content.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }
    : null
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      [t('nav.home'), pageUrl(localePath(lang, '/'))],
      [t('nav.articles'), pageUrl(localePath(lang, '/articles'))],
      [content.title, canonical],
    ].map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
  }

  return (
    <>
      <SEO
        title={content.metaTitle || content.title}
        description={content.answer || content.excerpt}
        keywords={content.keywords}
        image={content.image}
        type="article"
        lang={lang}
        path={path}
        hasArabic={hasArabic}
      />
      <JsonLd data={articleSchema} />
      {videoSchema && <JsonLd data={videoSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />
      <div className="relative flex min-h-56 items-end overflow-hidden bg-primary-950 sm:min-h-[16rem]">
        <img
          src={asset(article.image)}
          alt={content.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/95 via-primary-900/80 to-primary-900/40" />
        <div className="relative w-full">
          <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
            <Link
              to={localePath(lang, '/articles')}
              className="mb-4 inline-flex items-center text-sm text-primary-200 hover:text-white"
            >
              <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              {t('articleDetail.allArticles')}
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                <Icon className="h-8 w-8 text-gold-300" />
              </div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {content.title}
              </h1>
            </div>
          </div>
        </div>
      </div>
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {hasArabic && (
          <Link
            to={localePath(isArabic ? 'en' : 'ar', `/articles/${article.slug}`)}
            className="mb-6 inline-flex text-sm font-semibold text-primary-700 hover:underline"
          >
            {t(isArabic ? 'articleDetail.switchToEnglish' : 'articleDetail.switchToArabic')}
          </Link>
        )}
        <div className="mb-4 flex items-center gap-3">
          {formattedDate && (
            <time dateTime={article.date} className="text-sm font-semibold text-primary-700">
              {formattedDate}
            </time>
          )}
          <ViewCount slug={article.slug} />
        </div>
        {content.support && (
          <aside aria-labelledby="article-support" className="mb-4 rounded-xl border border-primary-300 bg-white p-5">
            <h2 id="article-support" className="font-bold text-primary-900">{content.support.title}</h2>
            {content.support.helpline && (
              <p className="mt-2 leading-relaxed text-slate-800">
                {content.support.helpline}{' '}
                <a href="tel:116123" className="font-bold text-primary-800 underline" dir="ltr">116 123</a>
                {' — '}{content.support.availability}{' '}
                <a href="https://www.samaritans.org/" className="text-primary-800 underline" dir="ltr">samaritans.org</a>.
              </p>
            )}
            <p className="mt-2 leading-relaxed text-slate-800">{content.support.guidance}</p>
          </aside>
        )}
        <section className="rounded-xl border border-primary-200 bg-primary-50 p-5">
          <h2 className="text-sm font-bold text-primary-900">{t('articleDetail.summary')}</h2>
          <p className="mt-2 text-lg leading-relaxed text-slate-800">{content.answer || content.excerpt}</p>
        </section>
        {article.video && (
          <div className="mt-6">
            <YouTubeFacade
              key={article.video}
              video={article.video}
              title={content.title}
              playLabel={t('articleDetail.playVideo', { title: content.title })}
              poster={article.videoPoster && asset(article.videoPoster)}
            />
            <a
              href={article.videoUrl || `https://www.youtube.com/watch?v=${article.video}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex font-semibold text-primary-700 hover:underline"
            >
              {t('articleDetail.watchVideo')}
            </a>
          </div>
        )}
        {headings.length > 0 && (
          <nav aria-labelledby="article-contents" className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
            <h2 id="article-contents" className="font-bold text-slate-900">{t('articleDetail.contents')}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-5">
              {headings.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-primary-800 underline underline-offset-2">{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <section className="mt-8 space-y-6 text-lg leading-relaxed text-slate-700">
          {article.video && <h2 className="text-2xl font-bold text-slate-900">{t('articleDetail.fullText')}</h2>}
          {content.blocks.map((block, idx) =>
            block.type === 'h' ? (
              <h2 key={idx} id={`section-${idx + 1}`} className="scroll-mt-24 pt-4 text-2xl font-bold text-slate-900">
                {block.text}
              </h2>
            ) : block.type === 'li' ? (
              <div key={idx} className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 flex-none rounded-full bg-gold-500" />
                <p>{block.text}</p>
              </div>
            ) : block.type === 'quote' ? (
              <blockquote
                key={idx}
                className={`${isArabic ? 'border-r-4' : 'border-l-4'} border-primary-600 bg-primary-50 px-6 py-4 font-serif italic text-slate-800`}
              >
                {block.text}
              </blockquote>
            ) : (
              <p key={idx}>{block.text}</p>
            ),
          )}
        </section>
        {takeaways.length > 0 && (
          <section className="mt-10 rounded-xl bg-primary-50 p-5 text-slate-800">
            <h2 className="text-xl font-bold text-primary-950">{t('articleDetail.takeaways')}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-5">
              {takeaways.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </section>
        )}
        {references.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-900">{t('articleDetail.sources')}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {references.map(({ url, label }) => (
                <li key={url}>
                  <a href={url} className="inline-block rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-primary-800 underline underline-offset-2">{label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {content.faq?.length > 0 && (
          <section className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              {t('articleDetail.faq')}
            </h2>
            <div className="mt-6 space-y-6">
              {content.faq.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-lg font-bold text-slate-900">{q}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-slate-700">{a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {relatedArticles.length > 0 && (
          <nav aria-label={t('articleDetail.related')} className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-slate-900">
              {t('articleDetail.related')}
            </h2>
            <ul className="mt-5 space-y-3">
              {relatedArticles.map((item) => {
                const related = localizeArticle(item, lang)
                return (
                  <li key={item.slug}>
                    <Link
                      to={localePath(lang, `/articles/${item.slug}`)}
                      className="font-semibold text-primary-700 hover:underline"
                    >
                      {related.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
        {article.socialLinkIds?.length > 0 && (
          <section className="mt-12 border-t border-slate-200 pt-8">
            <h2 className="text-2xl font-bold text-slate-900">{t('footer.followUs')}</h2>
            <SocialLinks ids={article.socialLinkIds} className="mt-4" />
          </section>
        )}
        <div className="mt-12 flex flex-wrap gap-4 border-t border-slate-200 pt-8">
          <a href="https://www.youtube.com/@AllahuRabi?sub_confirmation=1" className="btn-primary" target="_blank" rel="noopener noreferrer">
            <Youtube className="me-2 h-4 w-4" aria-hidden="true" />
            {t('articleDetail.subscribe')}
          </a>
          <Link to={localePath(lang, '/articles')} className="btn-secondary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('articleDetail.backToArticlesTitle')}
          </Link>
        </div>
      </article>
    </>
  )
}
