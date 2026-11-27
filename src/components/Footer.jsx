import { Link } from 'react-router-dom'
import { site } from '../data/site'

// Footer: brand line, quick links and contact email shown on every page
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <strong>{site.name}</strong>
            <p>{site.tagline}</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <nav className="footer__links">
            <Link to="/services">Services</Link>
            <Link to="/work">Work</Link>
            <Link to="/team">Team</Link>
            <Link to="/process">Process</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
        <p className="footer__note">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}