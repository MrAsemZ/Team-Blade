import { Link } from 'react-router-dom'
import { navigation, site } from '../data/site'
import Brand from './Brand'

const copyrightYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <Brand />
            <p>Independent software engineering studio.</p>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          </div>
          <nav aria-label="Footer navigation">
            <ul>{[...navigation, { to: '/contact', label: 'Contact' }].map(({ to, label }) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}</ul>
          </nav>
        </div>
        <p className="site-footer__legal">© {copyrightYear} {site.name}</p>
      </div>
    </footer>
  )
}
