import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Brand from './Brand'
import { navigation } from '../data/site'

function ThemeIcon({ dark }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden="true">
      {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
        : <path d="M20.5 15.05A8.75 8.75 0 0 1 8.95 3.5 8.75 8.75 0 1 0 20.5 15.05Z" />}
    </svg>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [openKey, setOpenKey] = useState(null)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const header = useRef(null)
  const menuButton = useRef(null)
  const open = openKey === location.key
  const close = () => setOpenKey(null)

  useEffect(() => {
    if (!open) return

    function onEscape(event) {
      if (event.key !== 'Escape') return
      setOpenKey(null)
      menuButton.current?.focus()
    }

    function onOutsidePress(event) {
      if (!header.current?.contains(event.target)) setOpenKey(null)
    }

    window.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutsidePress)
    return () => {
      window.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutsidePress)
    }
  }, [open])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem('blade-theme', theme) } catch { /* The selected theme still applies. */ }
  }

  return (
    <>
      <Link to={{ pathname: location.pathname, search: location.search, hash: '#main' }} className="skip-link"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          const main = document.getElementById('main')
          if (!main) return
          main.tabIndex = -1
          main.focus({ preventScroll: true })
          main.scrollIntoView()
        }}>
        Skip to main content
      </Link>
      <header className="site-header" ref={header} onBlur={event => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) close()
      }}>
        <div className="container site-header__inner">
          <Brand onClick={close} />
          <button className="site-header__menu-button icon-button" type="button" ref={menuButton}
            aria-controls="primary-navigation" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenKey(open ? null : location.key)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'm6 6 12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
          <nav id="primary-navigation" className="site-header__nav" aria-label="Main navigation" data-open={open}>
            {navigation.map(link => <NavLink key={link.to} to={link.to} onClick={close}>{link.label}</NavLink>)}
            <NavLink to="/contact" className="btn btn-primary site-header__mobile-cta" onClick={close}>Discuss a project</NavLink>
          </nav>
          <div className="site-header__actions">
            <button className="icon-button" type="button" onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
              <ThemeIcon dark={dark} />
            </button>
            <NavLink to="/contact" className="btn btn-primary site-header__desktop-cta">Discuss a project</NavLink>
          </div>
        </div>
      </header>
    </>
  )
}
