import { Link } from 'react-router-dom'
import { useState } from 'react'
import { services } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/services.css'

// Chevron icon for collapsible sections
const ChevronIcon = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform var(--duration-fast)' }}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

export default function Services() {
  usePageTitle('Services')
  const [openTechnical, setOpenTechnical] = useState(new Set())

  const toggleTechnical = (title) => {
    setOpenTechnical(prev => {
      const next = new Set(prev)
      if (next.has(title)) next.delete(title)
      else next.add(title)
      return next
    })
  }

  return (
    <main>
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
          {services.map((cat, catIndex) => (
            <div key={cat.category} className="service-category">
              <h2 className="service-category__title">{cat.category}</h2>
              <div className="services-grid">
                {cat.items.map((s, i) => (
                  <article key={s.title} className="service-card">
                    <div className="service-card__meta">
                      <span className="service-card__num">{catIndex + 1}.{i + 1}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p className="service-card__text">{s.text}</p>

                    <div className="service-card__outcomes">
                      <h4>What you get</h4>
                      <ul>
                        {s.outcomes.map((o) => <li key={o}>{o}</li>)}
                      </ul>
                    </div>

                    {s.technical && s.technical.length > 0 && (
                      <details className="service-card__technical" open={openTechnical.has(s.title)} onToggle={() => toggleTechnical(s.title)}>
                        <summary>
                          <span>For technical teams</span>
                          <ChevronIcon open={openTechnical.has(s.title)} />
                        </summary>
                        <ul>
                          {s.technical.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      </details>
                    )}

                    <Link to="/contact" className="service-card__cta link-arrow">
                      Talk about this →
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
          <p>Describe the problem in plain words. We will tell you honestly what would help.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Start a project</Link>
        </div>
      </section>
    </main>
  )
}