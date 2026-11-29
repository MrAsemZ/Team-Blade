import { usePreferences } from '../preferences'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

// Footer: brand line, quick links and contact email shown on every page
export default function Footer() {
  const { t } = usePreferences()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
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
      </div>
    </footer>
  )
}