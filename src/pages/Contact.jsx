import { Mail, MapPin, Clock, ArrowRight } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import SEO from '../components/SEO'
import JsonLd from '../components/JsonLd'
import { asset } from '../lib/asset'
import { useLang, useT } from '../i18n'

export default function Contact() {
  const lang = useLang()
  const t = useT()
  const email = t('footer.email')
  const contactData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: t('contact.seoTitle'),
    url: 'https://menempiq77.github.io/Rabi-Allah/contact',
    mainEntity: {
      '@type': 'Organization',
      name: 'Rabi Allah',
      email,
      contactPoint: {
        '@type': 'ContactPoint',
        email,
          contactType: 'customer support',
        availableLanguage: ['English', 'Arabic'],
      },
    },
  }
  return (
    <>
      <SEO
        title={t('contact.seoTitle')}
        description={t('contact.seoDescription')}
        keywords={t('contact.seoKeywords')}
        path="/contact"
        lang={lang}
        alternates={[
          { hrefLang: 'en', path: '/contact' },
          { hrefLang: 'ar', path: '/ar/contact' },
        ]}
      />
      <JsonLd data={contactData} />
      <div className="bg-primary-900 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-serif">
            {t('contact.heroTitle')}
          </h1>
          <p className="mt-4 text-lg text-primary-100">{t('contact.heroDescription')}</p>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{t('contact.getInTouch')}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{t('contact.getInTouchText')}</p>
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-100">
                  <Mail className="h-6 w-6 text-primary-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{t('contact.email')}</h3>
                  <a href={`mailto:${email}`} className="text-slate-600 hover:text-primary-700">
                    {email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-100">
                  <MapPin className="h-6 w-6 text-primary-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{t('contact.location')}</h3>
                  <p className="text-slate-600">{t('contact.onlineWorldwide')}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-100">
                  <Clock className="h-6 w-6 text-primary-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{t('contact.hours')}</h3>
                  <p className="text-slate-600">{t('contact.availability')}</p>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h3 className="font-semibold text-slate-900">{t('contact.followUs')}</h3>
              <SocialLinks className="mt-4" />
            </div>
            <div className="mt-10">
              <img
                src={asset('/images/contact-arches.jpg')}
                alt={t('contact.imageAlt')}
                className="aspect-[16/9] w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900">{t('contact.sendMessage')}</h2>
            <p className="mt-2 text-slate-600">{t('contact.formDescription')}</p>
            <form
              action={`mailto:${email}`}
              method="post"
              encType="text/plain"
              className="mt-6 space-y-5"
            >
              {[
                ['name', 'name'],
                ['email', 'email'],
              ].map(([id, key]) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-sm font-medium text-slate-700">
                    {t(`contact.${key}`)}
                  </label>
                  <input
                    type={id}
                    name={id}
                    id={id}
                    required
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                  {t('contact.message')}
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  required
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                {t('contact.submit')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
