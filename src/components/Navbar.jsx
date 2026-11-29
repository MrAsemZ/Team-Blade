import { usePreferences } from '../preferences'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site'

const links = [
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/team', label: 'Team' },
  { to: '/process', label: 'Process' },
]

// Navbar: top bar with page links; on phones the links hide behind a Menu button
export default function Navbar() {
  const { t, language, setLanguage, theme, setTheme } = usePreferences()
  const [open, setOpen] = useState(false)
  const languageLabel = language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'
  const themeLabel = language === 'ar'
    ? (theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الليلي')
    : (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
  const close = () => setOpen(false)

  return (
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
  )
}
