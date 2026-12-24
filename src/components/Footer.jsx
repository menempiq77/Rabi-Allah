import { Link } from 'react-router-dom'
import { Mail, MapPin, Clock } from 'lucide-react'
import SocialLinks from './SocialLinks'
import { asset } from '../lib/asset'
import { localePath, useLang, useT } from '../i18n'

export default function Footer() {
  const lang = useLang()
  const t = useT()
  const links = [
    ['home', '/'],
    ['about', '/about'],
    ['articles', '/articles'],
    ['videos', '/videos'],
    ['contact', '/contact'],
  ]

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <img
                src={asset('/images/logo.png')}
                alt={t('footer.logoAlt')}
                width="798"
                height="750"
                className="h-8 w-auto"
              />
              <h3 className="text-lg font-serif font-bold text-slate-900">
                {t('footer.siteName')}
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">{t('footer.tagline')}</p>
            <h4 className="mt-5 text-sm font-semibold uppercase tracking-wider text-slate-900">{t('footer.followUs')}</h4>
            <SocialLinks className="mt-3" />
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              {t('footer.quickLinks')}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {links.map(([key, path]) => (
                <li key={key}>
                  <Link to={localePath(lang, path)} className="hover:text-primary-700">
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              {t('footer.contact')}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary-700" />
                <span>{t('footer.onlineWorldwide')}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary-700" />
                <span>{t('footer.availability')}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary-700" />
                <a href={`mailto:${t('footer.email')}`} className="hover:text-primary-700">
                  {t('footer.email')}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
          <p suppressHydrationWarning>{t('footer.designedBy', { year: new Date().getUTCFullYear() })}</p>
        </div>
      </div>
    </footer>
  )
}
