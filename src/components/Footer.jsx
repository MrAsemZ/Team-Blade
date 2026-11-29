import { usePreferences } from '../preferences'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

// SVG Icons
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
)
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
)
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.24-3.423 3.006-7.797-8.127-8.18 8.533-3.314-3.245L3.258 2.25h3.384l6.173 7.168 6.248-7.168h3.3z"/></svg>
)
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
)

const BladeMark = ({ className }) => (
  <svg className={className} aria-hidden="true" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="32">
    <rect x="2" y="2" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="34" y="2" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="2" y="34" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
    <rect x="34" y="34" width="12" height="12" rx="3" fill="currentColor" opacity="0.6" />
  </svg>
)

// Navigation sections
const productLinks = [
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/team', label: 'Team' },
  { to: '/process', label: 'Process' },
]

const companyLinks = [
  { to: '/team', label: 'About us' },
  { href: 'https://github.com/blade', label: 'GitHub', external: true },
  { href: 'https://linkedin.com/company/blade', label: 'LinkedIn', external: true },
]

const legalLinks = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/security', label: 'Security' },
]

export default function Footer() {
<<<<<<< HEAD
  const { t } = usePreferences()
=======
  const year = new Date().getFullYear()

>>>>>>> d98b4f5 (test)
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
<<<<<<< HEAD
          <div>
            <strong>{site.name}</strong>
            <p>{t(site.tagline)}</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <nav className="footer__links">
            <Link to="/services">{t("Services")}</Link>
            <Link to="/work">{t("Work")}</Link>
            <Link to="/team">{t("Team")}</Link>
            <Link to="/process">{t("Process")}</Link>
            <Link to="/contact">{t("Contact")}</Link>
          </nav>
        </div>
        <p className="footer__note">© {new Date().getFullYear()} {site.name}{t(". All rights reserved.")}</p>
=======
          {/* Brand column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label={`${site.name} - Home`}>
              <BladeMark /> {site.name}
            </Link>
            <p className="footer__tagline">{site.tagline}</p>
            <address className="footer__contact">
              <a href={`mailto:${site.email}`}>
                <MailIcon /> {site.email}
              </a>
            </address>
          </div>

          {/* Product navigation */}
          <nav className="footer__nav" aria-label="Product">
            <h3 className="footer__nav-title">Product</h3>
            <ul className="footer__nav-list">
              {productLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer__nav-link">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company navigation */}
          <nav className="footer__nav" aria-label="Company">
            <h3 className="footer__nav-title">Company</h3>
            <ul className="footer__nav-list">
              {companyLinks.map(({ to, href, label, external }) => (
                <li key={label}>
                  {external ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="footer__nav-link">
                      {label}
                    </a>
                  ) : (
                    <Link to={to} className="footer__nav-link">{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal navigation */}
          <nav className="footer__nav" aria-label="Legal">
            <h3 className="footer__nav-title">Legal</h3>
            <ul className="footer__nav-list">
              {legalLinks.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="footer__nav-link">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">© {year} {site.name}. All rights reserved.</p>
          <div className="footer__social" role="list" aria-label="Social links">
            <a href="https://linkedin.com/company/blade" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://github.com/blade" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://twitter.com/blade" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Twitter">
              <TwitterIcon />
            </a>
          </div>
        </div>
>>>>>>> d98b4f5 (test)
      </div>
    </footer>
  )
}