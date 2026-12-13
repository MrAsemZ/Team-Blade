import { Link } from 'react-router-dom'
import { faq } from '../data/faq'
import { models } from '../data/models'
import { steps } from '../data/steps'
import { usePageTitle } from '../hooks/usePageTitle'
import { serviceSlug } from '../utils/serviceSlug'
import '../styles/process.css'

function ProcessStage({ step, index }) {
  return (
    <li className="process-stage">
      <details open={index === 0}>
        <summary>
          <span className="process-stage__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <strong>{step.title}</strong>
          <span className="process-disclosure-icon" aria-hidden="true" />
        </summary>
        <div className="process-stage__content">
          <p>{step.text}</p>
          <dl>
            <div><dt>What we do</dt><dd>{step.we}</dd></div>
            <div><dt>What you do</dt><dd>{step.you}</dd></div>
            <div><dt>What you receive</dt><dd>{step.get}</dd></div>
          </dl>
        </div>
      </details>
    </li>
  )
}

export default function Process() {
  usePageTitle('Process')

  return (
    <main id="main" className="process-page" tabIndex={-1}>
      <section className="page-intro" aria-labelledby="process-heading">
        <div className="container">
          <div className="page-intro__inner">
            <p className="eyebrow">Process</p>
            <h1 id="process-heading">Know what happens next.</h1>
            <p>From the first conversation to handover, see where you’ll make decisions, when you can try working software, and what your team receives.</p>
            <div className="process-intro__actions">
              <Link to="/process#stages" className="btn btn-primary">See the project stages</Link>
              <Link to="/process#engagements" className="btn btn-secondary">Compare ways to work</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="stages" className="section process-stages" tabIndex={-1} aria-labelledby="stages-heading">
        <div className="container process-split">
          <div className="process-section__intro">
            <h2 id="stages-heading">The five project stages.</h2>
          </div>
          <ol className="process-stage-list" role="list">
            {steps.map((step, index) => <ProcessStage key={step.title} step={step} index={index} />)}
          </ol>
        </div>
      </section>

      <section id="engagements" className="section process-models" tabIndex={-1} aria-labelledby="models-heading">
        <div className="container">
          <h2 id="models-heading">Three ways to work together.</h2>
          <div className="process-models__grid">
            {models.map(model => (
              <article key={model.name} className="process-model">
                <h3>{model.name}</h3>
                <p className="process-model__fit">{model.best}</p>
                <p>{model.how}</p>
                <ul>{model.points.map(point => <li key={point}>{point}</li>)}</ul>
                <Link
                  to={`/contact?engagement=${serviceSlug(model.name)}`}
                  className="btn btn-secondary"
                  aria-label={`Ask about this option: ${model.name}`}
                >
                  Ask about this option
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="questions" className="section process-faq" tabIndex={-1} aria-labelledby="faq-heading">
        <div className="container process-split">
          <div className="process-section__intro">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading">Before you get started.</h2>
          </div>
          <div className="process-faq__list">
            {faq.map(item => (
              <details key={item.q} className="process-faq__item">
                <summary>{item.q}<span className="process-disclosure-icon" aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-closing" aria-labelledby="process-closing-heading">
        <div className="container process-closing__inner">
          <div>
            <h2 id="process-closing-heading">Tell us what you’d like to make work better.</h2>
            <p>Share where things stand today, and we’ll talk through a scope that fits.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Talk to the team</Link>
        </div>
      </section>
    </main>
  )
}
