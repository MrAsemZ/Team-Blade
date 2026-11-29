<<<<<<< HEAD
import { usePreferences } from '../preferences'
import { useState } from 'react'
=======
import { useState, useEffect } from 'react'
>>>>>>> d98b4f5 (test)
import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site'

const links = [
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/team', label: 'Team' },
  { to: '/process', label: 'Process' },
]

// Blade mark SVG for logo
const BladeMark = ({ className, 'aria-hidden': ariaHidden = 'true' }) => (
  <svg
    className={className}
    aria-hidden={ariaHidden}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
  >
    <rect x="2" y="2" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="34" y="2" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="2" y="34" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="34" y="34" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
  </svg>
)

// Hamburger / Close icons
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

// Theme toggle icons (sun/moon)
const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

// Navbar component
export default function Navbar() {
  const { t, language, setLanguage, theme, setTheme } = usePreferences()
  const [open, setOpen] = useState(false)
<<<<<<< HEAD
  const languageLabel = language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'
  const themeLabel = language === 'ar'
    ? (theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الليلي')
    : (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
=======
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('light')
>>>>>>> d98b4f5 (test)
  const close = () => setOpen(false)

  // Initialize theme from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('blade-theme')
      if (saved) {
        setTheme(saved)
        document.documentElement.setAttribute('data-theme', saved)
      }
    } catch (e) {
      // localStorage unavailable, stay with default light
    }
  }, [])

  // Track scroll for shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    try {
      localStorage.setItem('blade-theme', newTheme)
      document.documentElement.setAttribute('data-theme', newTheme)
      // Update theme-color meta tags
      const metaLight = document.getElementById('theme-color-light')
      const metaDark = document.getElementById('theme-color-dark')
      if (metaLight && metaDark) {
        if (newTheme === 'dark') {
          metaLight.removeAttribute('media')
          metaDark.setAttribute('media', 'all')
        } else {
          metaLight.setAttribute('media', 'all')
          metaDark.removeAttribute('media')
        }
      }
    } catch (e) {
      // localStorage unavailable
    }
  }

  return (
<<<<<<< HEAD
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={close}>{site.name}</Link>

        <button
          className="navbar__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {t(open ? 'Close' : 'Menu')}
        </button>

        <nav className={`navbar__menu ${open ? 'is-open' : ''}`}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} onClick={close}>{t(label)}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary" onClick={close}>{t("Start a project")} </Link>
        </nav>
        <div className="navbar__preferences">
          <button type="button" lang={language === 'en' ? 'ar' : 'en'} title={languageLabel}
            aria-label={languageLabel} onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>
            <span dir="ltr">{language === 'en' ? 'AR' : 'EN'}</span>
          </button>
          <button type="button" title={themeLabel} aria-label={themeLabel}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === 'dark' ? <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
              </> : <path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
=======
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/" className="navbar__logo" onClick={close} aria-label={`${site.name} - Home`}>
            <BladeMark />
            {site.name}
          </Link>

          <div className="navbar__actions">
            <button
              className="navbar__theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>

            <button
              className="navbar__toggle"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="navbar-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          <nav id="navbar-menu" className={`navbar__menu ${open ? 'is-open' : ''}`} role="navigation" aria-label="Main navigation">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={close}
                className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary navbar__cta" onClick={close}>
              Start a project
            </Link>
            <button
              className="navbar__theme-toggle navbar__theme-toggle--mobile"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
            </button>
          </nav>
        </div>
      </header>
    </>
>>>>>>> d98b4f5 (test)
  )
}
