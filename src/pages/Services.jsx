import { Link, useLocation } from 'react-router-dom'
import { services, serviceCategories } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import { Icon } from '../components/Icons'
import '../styles/services.css'

export default function Services() {
  usePageTitle('Services')
  const { hash } = useLocation()
  const activeCategory = hash.slice(1) || 'all'

  return (
    <main id="main">
      {/* Hero */}
      <section className="section section--hero" aria-labelledby="services-heading">
        <div className="container">
          <div className="hero-content">
            <p className="eyebrow">Services</p>
            <h1 id="services-heading">What we can build for you.</h1>
            <p className="services__lead">
              Explore our most popular services by category or tell us about a project of your own.
            </p>
            <Link to="/contact" className="btn btn-primary btn-lg hero-cta">
              Discuss a custom project <Icon name="arrowRight" className="action-icon" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <nav className="category-nav" aria-label="Service categories" role="navigation">
        <div className="container">
          <div className="category-nav__inner">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                className={`category-nav__item ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => window.location.hash = cat.id}
                aria-current={activeCategory === cat.id ? 'location' : undefined}
                aria-controls="services-content"
              >
                <span className="category-nav__icon" aria-hidden="true">
                  <Icon name={cat.icon} className="icon" />
                </span>
                <span className="category-nav__label">{cat.label}</span>
                <span className="category-nav__count" aria-hidden="true">
                  {services.find(s => s.id === cat.id)?.items.length || 0}
                </span>
              </button>
            ))}
            <button
              className={`category-nav__item ${activeCategory === 'custom' ? 'active' : ''}`}
              onClick={() => window.location.hash = 'custom-project'}
              aria-current={activeCategory === 'custom' ? 'location' : undefined}
              aria-controls="services-content"
            >
              <span className="category-nav__icon" aria-hidden="true">
                <Icon name="sparkle" className="icon" />
              </span>
              <span className="category-nav__label">Custom</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Services Content */}
      <section
        id="services-content"
        className="section section--services"
        aria-label="Our services"
        role="region"
      >
        <div className="container">
          {/* All Services View */}
          {activeCategory === 'all' && (
            <div className="services-overview">
              <div className="services-overview__header">
                <h2>All services</h2>
                <p className="services-overview__subtitle">
                  {services.reduce((acc, cat) => acc + cat.items.length, 0)} productized engagements, fixed scope, clear outcomes.
                </p>
              </div>
              <div className="services-overview__grid">
                {services.map((cat) => (
                  <article key={cat.id} className="category-preview">
                    <header className="category-preview__header">
                      <span className="category-preview__icon" aria-hidden="true">
                        <Icon name={cat.icon} className="icon" />
                      </span>
                      <div>
                        <h3 className="category-preview__title">{cat.label}</h3>
                        <p className="category-preview__count">{cat.items.length} services</p>
                      </div>
                    </header>
                    <ul className="category-preview__list">
                      {cat.items.map((s) => (
                        <li key={s.title} className="category-preview__item">
                          <span className="category-preview__name">{s.title}</span>
                          <span className="category-preview__desc">{s.text}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/services#${cat.id}`}
                      className="category-preview__link link-arrow"
                    >
                      View all <Icon name="arrowRight" className="action-icon" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Individual Category Views */}
          {services.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className={`service-category ${activeCategory !== cat.id && activeCategory !== 'all' ? 'hidden' : ''}`}
              role="region"
              aria-labelledby={`${cat.id}-heading`}
              tabIndex={-1}
            >
              <header className="service-category__header">
                <div className="service-category__icon" aria-hidden="true">
                  <Icon name={cat.icon} className="icon" />
                </div>
                <div>
                  <h2 id={`${cat.id}-heading`} className="service-category__title">{cat.label}</h2>
                  <p className="service-category__description">{cat.description}</p>
                </div>
              </header>
              <div className="services-grid">
                {cat.items.map((s) => (
                  <article key={s.title} className="service-card">
                    <header className="service-card__header">
                      <h3 className="service-card__title">{s.title}</h3>
                      <p className="service-card__text">{s.text}</p>
                    </header>

                    <div className="service-card__outcomes" aria-label="What you get">
                      <h4 className="service-card__outcomes-title">What you get</h4>
                      <ul>
                        {s.outcomes.map((o) => (
                          <li key={o}>
                            <Icon name="check" className="check-icon" aria-hidden="true" />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {s.technical && s.technical.length > 0 && (
                      <details className="service-card__technical">
                        <summary>
                          <span>Technical details</span>
                          <Icon name="chevronRight" className="chevron-icon" aria-hidden="true" />
                        </summary>
                        <ul>
                          {s.technical.map((t) => (
                            <li key={t}>
                              <Icon name="bullet" className="bullet-icon" aria-hidden="true" />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}

                    <footer className="service-card__footer">
                      <Link to="/contact" className="service-card__cta link-arrow">
                        Discuss this <Icon name="arrowRight" className="action-icon" aria-hidden="true" />
                      </Link>
                    </footer>
                  </article>
                ))}
              </div>

              {activeCategory === cat.id && (
                <Link className="catalogue-back link-arrow" to="/services#all">
                  <Icon name="arrowLeft" className="action-icon" aria-hidden="true" />
                  Back to all services
                </Link>
              )}
            </div>
          ))}

          {/* Custom Projects */}
          <div
            id="custom-project"
            className={`service-category custom-project ${activeCategory !== 'custom' && activeCategory !== 'all' ? 'hidden' : ''}`}
            role="region"
            aria-labelledby="custom-project-heading"
            tabIndex={-1}
          >
            <header className="service-category__header custom-project__header">
              <div className="custom-project__icon" aria-hidden="true">
                <Icon name="sparkle" className="icon" />
              </div>
              <div>
                <h2 id="custom-project-heading" className="service-category__title">Custom projects</h2>
                <p className="service-category__description">
                  These are our most popular services. We also build fully custom software around your customers, your team, and the tools you already use.
                </p>
              </div>
            </header>
            <div className="custom-project__content">
              <p className="custom-project__text">
                Tell us what you'd like it to do. We'll shape a proposal around the outcomes you need — not a preset package.
              </p>
              <ul className="custom-project__features">
                <li>
                  <Icon name="check" className="check-icon" aria-hidden="true" />
                  Fixed-scope or retainer — your choice
                </li>
                <li>
                  <Icon name="check" className="check-icon" aria-hidden="true" />
                  You own the code and IP
                </li>
                <li>
                  <Icon name="check" className="check-icon" aria-hidden="true" />
                  30 days handover support included
                </li>
                <li>
                  <Icon name="check" className="check-icon" aria-hidden="true" />
                  Optional ongoing maintenance
                </li>
              </ul>
              <Link to="/contact" className="btn btn-primary btn-lg custom-project__cta">
                Discuss a custom project <Icon name="arrowRight" className="action-icon" aria-hidden="true" />
              </Link>
            </div>

            {activeCategory === 'custom' && (
              <Link className="catalogue-back link-arrow" to="/services#all">
                <Icon name="arrowLeft" className="action-icon" aria-hidden="true" />
                Back to all services
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}