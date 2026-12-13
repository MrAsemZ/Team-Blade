import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

function hashId(hash) {
  try { return decodeURIComponent(hash.slice(1)) } catch { return hash.slice(1) }
}

export default function ScrollToTop() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())
  const triggers = useRef(new Map())
  const previous = useRef(null)

  useLayoutEffect(() => {
    const original = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = original }
  }, [])

  useLayoutEffect(() => {
    const from = previous.current
    previous.current = location
    const restored = navigationType === 'POP' && from?.key !== location.key
      ? positions.current.get(location.key) : undefined
    const main = document.getElementById('main')
    const hash = hashId(location.hash)
    const sectionId = location.pathname === '/services' && hash === 'custom' ? 'custom-project' : hash
    const section = sectionId ? document.getElementById(sectionId) : null

    if (restored !== undefined) {
      const trigger = triggers.current.get(location.key)
      const landmark = trigger && document.querySelector(trigger.landmark)
      const link = landmark && Array.from(landmark.querySelectorAll('a[href]'))
        .find(anchor => anchor.getAttribute('href') === trigger.href && anchor.getClientRects().length)
      if (link) link.focus({ preventScroll: true })
      window.scrollTo(0, restored)
    } else if (section) {
      section.focus({ preventScroll: true })
      section.scrollIntoView({ block: 'start' })
    } else if (!from || from.pathname !== location.pathname) {
      if (from && main) {
        main.tabIndex = -1
        main.focus({ preventScroll: true })
      }
      window.scrollTo(0, 0)
    }

    function recordScroll() {
      positions.current.set(location.key, window.scrollY)
    }

    function rememberLink(event) {
      const link = event.target.closest?.('a[href^="#/"]')
      const landmark = link?.closest('main, header, footer')
      if (landmark) triggers.current.set(location.key, {
        href: link.getAttribute('href'),
        landmark: landmark.tagName.toLowerCase(),
      })
    }

    recordScroll()
    window.addEventListener('scroll', recordScroll, { passive: true })
    document.addEventListener('focusin', rememberLink)
    document.addEventListener('click', rememberLink, true)
    return () => {
      window.removeEventListener('scroll', recordScroll)
      document.removeEventListener('focusin', rememberLink)
      document.removeEventListener('click', rememberLink, true)
    }
  }, [location, navigationType])

  return null
}
