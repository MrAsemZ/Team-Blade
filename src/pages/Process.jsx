import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { steps } from '../data/steps'
import { models } from '../data/models'
import { faq } from '../data/faq'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/process.css'

export default function Process() {
  usePageTitle('Process')
  const [active, setActive] = useState(0)
  return (
    <main id="main">
      {/* Timeline */}
      <section className="section section--timeline" aria-labelledby="process-heading">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="eyebrow">Process</p>
              <h1 id="process-heading">How a project with Blade works.</h1>
              <p className="process__lead">
                No surprises. Here is what happens at each stage, what we need
                from you, and what you receive.
              </p>
            </div>
          </div>

          <div className="timeline">
            {steps.map((step, i) => (
              <Fragment key={step.title}>
                <button className={`timeline__tab ${i === active ? 'is-active' : ''}`}
                  style={{ gridRow: i + 1 }} id={`phase-${i}`}
                  aria-controls={`phase-detail-${i}`} aria-expanded={i === active}
                  onClick={() => setActive(i)}>
                  <span className="timeline__tab-number">{i + 1}</span>{step.title}
                </button>
                <div className="timeline__panel" role="region" hidden={i !== active}
                  id={`phase-detail-${i}`} aria-labelledby={`phase-${i}`}>
              <h2>{step.title}</h2>
              <p className="timeline__text">{step.text}</p>

              <div className="timeline__cols">
                <div className="timeline__col">
                  <h3>What we do</h3>
                  <p>{step.we}</p>
                </div>
                <div className="timeline__col">
                  <h3>What you do</h3>
                  <p>{step.you}</p>
                </div>
                <div className="timeline__col">
                  <h3>What you receive</h3>
                  <p>{step.get}</p>
                </div>
              </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="section section--models" aria-labelledby="models-heading">
        <div className="container">
          <p className="eyebrow">Working together</p>
          <h2 id="models-heading">Three ways to work with us.</h2>
          <div className="models-grid">
            {models.map((m) => (
              <article key={m.name} className="model-card">
                <h3>{m.name}</h3>
                <p className="model-card__best">Best for: {m.best}</p>
                <p>{m.how}</p>
                <ul>
                  {m.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <Link to="/contact" className="model-card__link link-arrow">Ask about this option <span className="action-icon" aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--faq" aria-labelledby="faq-heading">
        <div className="container">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-heading">Things people ask before they start.</h2>
          <div className="faq-list">
            {faq.map((item, i) => (
              <details key={item.q} className="faq-item" style={{ '--delay': `${i * 50}ms` }}>
                <summary>{item.q}</summary>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="cta-heading">
        <div className="container">
          <h2 id="cta-heading">Have a project in mind?</h2>
          <p>Tell us what you need and we will suggest the best way to work together.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Talk to the team</Link>
        </div>
      </section>
    </main>
  )
}
