import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const location = useLocation()
  const previous = useRef(null)
  useLayoutEffect(() => {
    const from = previous.current
    previous.current = location
    if (location.pathname.startsWith('/work/')) return
    if (location.pathname === '/' && from?.state?.exampleCard) {
      const card = document.getElementById(from.state.exampleCard)
      if (card) {
        card.focus({ preventScroll: true })

        return
      }
    }
    if (location.pathname === '/services' && location.hash) {
      const section = document.getElementById(location.hash.slice(1))
      if (section) {
        section.focus({ preventScroll: true })
        section.scrollIntoView({ block: 'start' })
        return
      }
    }
    if (location.hash === '#examples') document.getElementById('examples')?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location])
  return null
}
