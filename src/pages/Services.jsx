import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { serviceCategories, services } from '../data/services'
import { usePageTitle } from '../hooks/usePageTitle'
import { serviceSlug } from '../utils/serviceSlug'
import '../styles/services.css'

function ServiceItem({ service }) {
  return (
    <li className="service-item">
      <details>
        <summary>
          <span className="service-item__summary">
            <strong>{service.title}</strong>
            <span>{service.text}</span>
          </span>
          <span className="service-item__indicator" aria-hidden="true" />
        </summary>
        <div className="service-item__body">
          <div>
            <h3>Typical deliverables</h3>
            <ul>{service.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
          </div>
          <div>
            <h3>Technical approach</h3>
            <ul>{service.technical.map(detail => <li key={detail}>{detail}</li>)}</ul>
          </div>
          <Link
            to={`/contact?service=${serviceSlug(service.title)}`}
            className="btn btn-secondary"
            aria-label={`Discuss this service: ${service.title}`}
          >
            Discuss this service
          </Link>
        </div>
      </details>
    </li>
  )
}

function ServiceCategory({ category, items }) {
  const heading = `${category.id}-heading`

  return (
    <section id={category.id} tabIndex={-1} className="service-group" aria-labelledby={heading}>
      <div className="service-group__intro">
        <Icon name={category.icon} className="service-group__icon" />
        <h2 id={heading}>{category.label}</h2>
        <p>{category.description}</p>
      </div>
      <ul className="service-group__list" role="list">
        {items.map(service => <ServiceItem key={service.title} service={service} />)}
      </ul>
    </section>
  )
}

export default function Services() {
  usePageTitle('Services')
  const categories = serviceCategories.filter(category => category.id !== 'all')

  return (
    <main id="main" className="services-page" tabIndex={-1}>
      <section className="page-intro" aria-labelledby="services-heading">
        <div className="container services-intro__layout">
          <div className="page-intro__inner">
            <p className="eyebrow">Services</p>
            <h1 id="services-heading">Software shaped around your work.</h1>
            <p>Build a website, replace a manual workflow, or get focused help with payments, security, and testing. Explore what a project could include.</p>
            <div className="services-intro__actions">
              <Link to="/services#all" className="btn btn-primary">Explore services</Link>
              <Link to="/contact" className="btn btn-secondary">Discuss a project</Link>
            </div>
          </div>
          <nav className="service-index" aria-label="Service categories">
            <span className="service-index__label">Jump to</span>
            <ul>
              {categories.map(category => (
                <li key={category.id}><Link to={`/services#${category.id}`}>{category.label}</Link></li>
              ))}
              <li><Link to="/services#custom-project">Custom projects</Link></li>
            </ul>
          </nav>
        </div>
      </section>

      <div id="all" className="container" tabIndex={-1} role="region" aria-label="Service catalogue">
        {categories.map(category => (
          <ServiceCategory
            key={category.id}
            category={category}
            items={services.find(group => group.id === category.id).items}
          />
        ))}
      </div>

      <section id="custom-project" tabIndex={-1} className="section services-closing" aria-labelledby="custom-project-heading">
        <div className="container">
          <div className="services-closing__panel">
            <div>
              <p className="eyebrow">Custom projects</p>
              <h2 id="custom-project-heading">Have something else in mind?</h2>
              <p>Tell us how your team works and what you’d like to improve. We’ll help define the scope, how to work together, and what support you’ll need after launch.</p>
            </div>
            <div className="services-closing__actions">
              <Link to="/contact" className="btn btn-primary">Discuss a custom project</Link>
              <Link to="/process" className="btn btn-secondary">See how we work</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
