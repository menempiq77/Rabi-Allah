import { useEffect, useRef, useState } from 'react'
import { Eye } from 'lucide-react'
import { localePath, useLang, useT } from '../i18n'
import { analyticsOrigin, trackingPath } from '../lib/analytics'

const counts = new Map()
let countersDisabled = false

function getCount(path) {
  if (!counts.has(path)) {
    if (countersDisabled) return Promise.resolve(null)
    counts.set(path, fetch(`${analyticsOrigin}/counter/${encodeURIComponent(path)}.json`, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).then(async (response) => {
      if (response.status === 403) countersDisabled = true
      if (!response.ok) return null
      const { count } = await response.json()
      const value = Number(String(count).replace(/,/g, ''))
      return count != null && count !== '' && Number.isSafeInteger(value) && value > 0 ? value : null
    }).catch(() => null))
  }
  return counts.get(path)
}

export default function ViewCount({ slug }) {
  const lang = useLang()
  const t = useT()
  const path = trackingPath(localePath(lang, `/articles/${slug}`))
  const badge = useRef(null)
  const [result, setResult] = useState(null)
  const count = result?.path === path ? result.count : null

  useEffect(() => {
    let active = true
    function load() {
      getCount(path).then((value) => {
        if (active) setResult({ path, count: value })
      })
    }
    if (counts.has(path) || !('IntersectionObserver' in window)) {
      load()
      return () => { active = false }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      load()
    })
    observer.observe(badge.current)
    return () => {
      observer.disconnect()
      active = false
    }
  }, [path])

  const label = count ? t('site.viewCount', { count: new Intl.NumberFormat(lang).format(count) }) : undefined
  return (
    <span ref={badge} className="inline-flex h-4 w-16 shrink-0 items-center text-xs font-normal normal-case leading-none text-slate-600">
      {count && (
        <span className="inline-flex min-w-0 items-center gap-1" role="img" aria-label={label} title={label}>
          <Eye aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate tabular-nums">{new Intl.NumberFormat(lang, { notation: 'compact' }).format(count)}</span>
        </span>
      )}
    </span>
  )
}
