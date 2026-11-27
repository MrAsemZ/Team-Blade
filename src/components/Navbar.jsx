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
  const [open, setOpen] = useState(false)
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
          {open ? 'Close' : 'Menu'}
        </button>

        <nav className={`navbar__menu ${open ? 'is-open' : ''}`}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} onClick={close}>{label}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary" onClick={close}>
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  )
}