import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { trackingPath } from '../lib/analytics'

export default function AnalyticsTracker() {
  const { pathname } = useLocation()
  const previousPath = useRef(null)
  const pending = useRef([])

  useEffect(() => {
    const script = document.querySelector('script[data-goatcounter]')
    function flush() {
      pending.current.splice(0).forEach((view) => window.goatcounter?.count?.(view))
    }
    script?.addEventListener('load', flush)
    return () => script?.removeEventListener('load', flush)
  }, [])

  useEffect(() => {
    const path = trackingPath(pathname)
    const previous = previousPath.current
    previousPath.current = path
    if (!previous || previous === path) return

    const view = { path, title: document.title, referrer: new URL(previous, location.origin).href }
    if (window.goatcounter?.count) {
      window.goatcounter.count(view)
    } else {
      pending.current.push(view)
    }
  }, [pathname])

  return null
}
