import { Link, useLocation } from 'react-router-dom'
import { services } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/services.css'

export default function Services() {
  usePageTitle('Services')
  const { hash } = useLocation()
  return (
    <main id="main">
      {/* Hero */}
      <section className="section section--hero" aria-labelledby="services-heading">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1 id="services-heading">What we can build for you.</h1>
          <p className="services__lead">
            Explore our most popular services by category or tell us about a project of your own.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section section--services" aria-label="Our services">
        <div className="container catalogue-layout">
          <nav className="catalogue-index" id="categories" tabIndex={-1} aria-label="Service categories">
            <h2>Browse services</h2>
            {services.map(group => <Link key={group.id} to={`/services#${group.id}`} aria-current={hash === `#${group.id}` ? "location" : undefined}>{group.category}</Link>)}
            <Link to="/services#custom-project">Custom projects</Link>
          </nav>
          <div>
          {services.map((cat) => (
            <div key={cat.category} className="service-category">
              <h2 id={cat.id} tabIndex={-1} className="service-category__title">{cat.category}</h2>
              <div className="services-grid">
                {cat.items.map((s) => (
                  <article key={s.title} className="service-card">
                    <h3>{s.title}</h3>
                    <p className="service-card__text">{s.text}</p>

                    <div className="included-features">
                      <h4>What you get</h4>
                      <ul>
                        {s.outcomes.map((o) => <li key={o}>{o}</li>)}
                      </ul>
                    </div>

                    {s.technical && s.technical.length > 0 && (
                      <details className="service-card__technical">
                        <summary>
                          <span>View technical details</span>
                        </summary>
                        <ul>
                          {s.technical.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      </details>
                    )}

                    <Link to="/contact" className="service-card__cta link-arrow">
                      Talk about this <span className="action-icon" aria-hidden="true">→</span>
                    </Link>
                  </article>
                ))}
              </div>
              <Link className="catalogue-back" to="/services#categories">Browse other services ↑</Link>
            </div>
          ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="custom-project">
        <div className="container">
          <h2 id="custom-project" tabIndex={-1}>Have a different project in mind?</h2>
          <p>These are our most popular services. We also build fully custom software around your customers, your team, and the tools you already use. Tell us what you’d like it to do.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Discuss a custom project</Link>
        </div>
      </section>
    </main>
  )
}
