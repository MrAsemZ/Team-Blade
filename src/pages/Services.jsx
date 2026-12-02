import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/services.css'

export default function Services() {
  usePageTitle('Services')
  return (
    <main id="main">
      {/* Hero */}
      <section className="section section--hero" aria-labelledby="services-heading">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1 id="services-heading">What we can build for you.</h1>
          <p className="services__lead">
            Whether you have a new idea or software that needs fixing, we
            cover the whole job: design, build, test and security. Pick what
            you need, or tell us the problem and we will recommend the rest.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section section--services" aria-label="Our services">
        <div className="container">
          {services.map((cat) => (
            <div key={cat.category} className="service-category">
              <h2 className="service-category__title">{cat.category}</h2>
              <div className="services-grid">
                {cat.items.map((s) => (
                  <article key={s.title} className="service-card">
                    <h3>{s.title}</h3>
                    <p className="service-card__text">{s.text}</p>

                    <details className="service-card__technical">
                      <summary>What you get</summary>
                      <ul>
                        {s.outcomes.map((o) => <li key={o}>{o}</li>)}
                      </ul>
                    </details>

                    {s.technical && s.technical.length > 0 && (
                      <details className="service-card__technical">
                        <summary>
                          <span>For technical teams</span>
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
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="cta-heading">
        <div className="container">
          <h2 id="cta-heading">Not sure what you need?</h2>
          <p>Tell us about a task that takes too much time. We’ll help you work out where to start.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Talk to the team</Link>
        </div>
      </section>
    </main>
  )
}
