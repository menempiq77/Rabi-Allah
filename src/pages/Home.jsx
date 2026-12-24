import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Hero from '../components/Hero'
import SEO from '../components/SEO'
import JsonLd from '../components/JsonLd'
import SocialLinks from '../components/SocialLinks'
import { socialUrls } from '../data/socialLinks'
import { articles } from '../data/articles'
import { asset } from '../lib/asset'
import { localizeArticle } from '../lib/article'
import { localePath, useLang, useT } from '../i18n'

export default function Home() {
  const lang = useLang()
  const t = useT()
  const isArabic = lang === 'ar'
  const latest = (isArabic ? articles.filter((article) => article.ar) : articles).slice(0, 6)
  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rabi Allah',
    url: 'https://menempiq77.github.io/Rabi-Allah',
    logo: 'https://menempiq77.github.io/Rabi-Allah/images/logo.png',
    description: t('home.seoDescription'),
    sameAs: socialUrls,
  }
  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rabi Allah',
    url: 'https://menempiq77.github.io/Rabi-Allah',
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
        alternates={[
          { hrefLang: 'en', path: '/' },
          { hrefLang: 'ar', path: '/ar' },
        ]}
      />
      <JsonLd data={organizationData} />
      <JsonLd data={websiteData} />
      <Hero />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title">{t('home.welcomeTitle')}</h2>
            {t('home.welcomeParagraphs').map((paragraph) => (
              <p key={paragraph} className="mt-6 text-lg leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-4">
              {t('home.tags').map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-800"
                >
                  <CheckCircle className="mr-1 inline h-4 w-4" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={asset('/images/welcome-quran.jpg')}
              alt={t('home.imageAlt')}
              className="aspect-square w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-700">
                {t('home.articlesVideos')}
              </p>
              <h2 className="section-title mt-2">{t('home.latestTitle')}</h2>
              <p className="section-subtitle">{t('home.latestDescription')}</p>
            </div>
            <Link to={localePath(lang, '/articles')} className="btn-primary">
              {t('home.viewAllArticles')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((article) => {
              const content = localizeArticle(article, lang)
              return (
                <Link
                  key={article.slug}
                  to={localePath(lang, `/articles/${article.slug}`)}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg transition hover:shadow-xl"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={asset(article.image)}
                      alt={content.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-700">
                      {content.category && <span>{content.category}</span>}
                      {content.video && (
                        <span className="rounded-full bg-gold-100 px-2 py-1 text-gold-800">
                          {t('home.watch')}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 transition group-hover:text-primary-700">
                      {content.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-slate-600">{content.excerpt}</p>
                    <p className="mt-4 text-sm font-semibold text-primary-700">
                      {t('home.readMore')}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-700">
              {t('home.categoriesEyebrow')}
            </p>
            <h2 className="section-title mt-2">{t('home.categoriesTitle')}</h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t('home.categories').map((category) => (
              <Link
                key={category.title}
                to={localePath(lang, '/articles')}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-lg"
              >
                <h3 className="text-lg font-bold text-slate-900">{category.title}</h3>
                <p className="mt-2 text-slate-600">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-primary-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">
              {t('home.whyEyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl font-serif">
              {t('home.whyTitle')}
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t('home.features').map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm"
              >
                <h3 className="text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-primary-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="section-title">{isArabic ? 'تابع ربي الله في كل مكان' : 'Follow Rabi Allah Everywhere'}</h2>
          <p className="section-subtitle mt-3">
            {isArabic
              ? 'فيديوهات ومقاطع ومقالات وإجابات جديدة كل أسبوع — اختر منصتك المفضلة.'
              : 'New videos, clips, articles and answers every week — pick your favourite platform.'}
          </p>
          <SocialLinks className="mt-8 justify-center" />
        </div>
      </section>
      <section className="bg-slate-900 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <blockquote className="text-xl font-serif italic leading-relaxed">
            {t('home.quote')}
          </blockquote>
          <p className="mt-4 text-gold-300">{t('home.quoteAttribution')}</p>
        </div>
      </section>
    </>
  )
}
