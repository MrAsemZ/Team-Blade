import { Link } from 'react-router-dom'
import { site } from '../data/site'

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const BladeMark = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" width="32" height="32">
    <rect x="2" y="2" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="34" y="2" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="2" y="34" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="34" y="34" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
  </svg>
)

const links = [
  { to: '/services', label: 'Services' },
  { to: '/#examples', label: 'What we build' },
  { to: '/team', label: 'Team' },
  { to: '/process', label: 'Process' },
  { to: '/contact', label: 'Contact' },
]

const copyrightYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label={`${site.name} - Home`}>
              <BladeMark /> {site.name}
            </Link>
            <p className="footer__tagline">{site.tagline}</p>
            <address className="footer__contact">
              <a href={`mailto:${site.email}`}><MailIcon /> {site.email}</a>
            </address>
          </div>
          <nav className="footer__nav" aria-label="Footer navigation">
            <h3 className="footer__nav-title">Explore</h3>
            <ul className="footer__nav-list">
              {links.map(({ to, label }) => (
                <li key={to}><Link to={to} className="footer__nav-link">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__bottom">
          <p className="footer__copyright">© {copyrightYear} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
