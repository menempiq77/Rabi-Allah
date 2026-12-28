import { Link } from 'react-router-dom'
import { useLang, useT } from '../i18n'
import { articleTopicPath } from '../lib/articleTopics'

export default function TopicTabs({ topics, current }) {
  const lang = useLang()
  const t = useT()

  return (
    <nav aria-label={t('topics.navigation')} className="overflow-x-auto border-b border-slate-200">
      <ul className="flex w-max min-w-full items-center gap-4 sm:gap-6">
        {['all', ...topics.map(({ id }) => id)].map((id) => (
          <li key={id}>
            <Link
              to={articleTopicPath(lang, id === 'all' ? undefined : id)}
              aria-current={current === id ? 'page' : undefined}
              className={`block whitespace-nowrap border-b-2 px-1 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-primary-700 ${current === id ? 'border-primary-700 text-primary-800' : 'border-transparent text-slate-700 hover:border-primary-300 hover:text-primary-800'}`}
            >
              {t(`topics.${id}`)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
