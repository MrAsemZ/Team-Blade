import { useState } from 'react'
import { Link } from 'react-router-dom'
import { steps } from '../data/steps'
import { models } from '../data/models'
import { faq } from '../data/faq'
import '../styles/process.css'
import { usePageTitle } from '../hooks/usePageTitle'

// Process: clickable timeline, engagement models and FAQ
export default function Process() {
   usePageTitle('Process')  
  const [active, setActive] = useState(0) // index of the phase currently shown
  const step = steps[active]

  return (
    <main>
      <section className="section">
        <div className="container">
          <p className="eyebrow">Process</p>
          <h1>How a project with Blade works.</h1>
          <p className="process__lead">
            No surprises. Here is what happens at each stage, what we need
            from you, and what you receive.
          </p>

          <div className="timeline">
            <ol className="timeline__tabs">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <button
                    className={i === active ? 'is-active' : ''}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                  >
                    <span>{i + 1}</span> {s.title}
                  </button>
                </li>
              ))}
            </ol>

            <div className="timeline__panel">
              <h2>{step.title}</h2>
              <p className="timeline__text">{step.text}</p>
              <div className="timeline__cols">
                <div><h3>What we do</h3><p>{step.we}</p></div>
                <div><h3>What you do</h3><p>{step.you}</p></div>
                <div><h3>What you receive</h3><p>{step.get}</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">Working together</p>
          <h2>Three ways to work with us.</h2>
          <div className="models">
            {models.map((m) => (
              <article key={m.name}>
                <h3>{m.name}</h3>
                <p className="models__best">Best for: {m.best}</p>
                <p>{m.how}</p>
                <ul>{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq">
          <p className="eyebrow">Questions</p>
          <h2>Things people ask before they start.</h2>
          {faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to start?</h2>
          <p>Tell us what you need and we will suggest the best way to work together.</p>
          <Link to="/contact" className="btn btn-primary">Start a project</Link>
        </div>
      </section>
    </main>
  )
}