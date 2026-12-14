import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { settleAnchor } from '../utils/settleAnchor'

type ReadingPosition = { top: number; openStudies: string[]; linkIndex: number }
const positions = new Map<string, ReadingPosition>()

export function useMitNavigation() {
  const main = useRef<HTMLElement>(null)
  const { key, hash } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => { history.scrollRestoration = previous }
  }, [])

  useLayoutEffect(() => {
    const page = main.current
    if (!page) return
    const saved = navigationType === 'POP' ? positions.get(key) : undefined

    if (saved) {
      for (const study of page.querySelectorAll<HTMLDetailsElement>('details[id]')) {
        study.open = saved.openStudies.includes(study.id)
      }
      page.querySelectorAll<HTMLAnchorElement>('a[href]')[saved.linkIndex]?.focus({ preventScroll: true })
      window.scrollTo({ top: saved.top, behavior: 'instant' })
      return
    }

    const id = hash.slice(1)
    const target = id && document.getElementById(id)
    if (target instanceof HTMLElement && page.contains(target)) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
      return settleAnchor(id)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, key, navigationType])

  function rememberPosition(event: MouseEvent<HTMLElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
    if (!link || (link.target && link.target !== '_self') || link.origin !== window.location.origin) return

    const page = event.currentTarget
    positions.set(key, {
      top: window.scrollY,
      openStudies: Array.from(page.querySelectorAll<HTMLDetailsElement>('details[id][open]'), study => study.id),
      linkIndex: Array.from(page.querySelectorAll('a[href]')).indexOf(link),
    })
  }

  return { main, rememberPosition }
}
