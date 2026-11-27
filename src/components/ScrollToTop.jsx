import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// ScrollToTop: smoothly scrolls to the top every time you navigate (even to the same page)
export default function ScrollToTop() {
  const { key } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [key])

  return null
}   