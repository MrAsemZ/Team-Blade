import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-intro"><div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>Find a service, browse the work, or return to the homepage.</p>
        <div className="home-hero__actions">
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <Link to="/work" className="btn btn-secondary">Browse work</Link>
        </div>
      </div></section>
    </main>
  )
}
