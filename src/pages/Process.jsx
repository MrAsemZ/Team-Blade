import { usePreferences } from '../preferences'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { steps } from '../data/steps'
import { models } from '../data/models'
import { faq } from '../data/faq'
import '../styles/process.css'
import { usePageTitle } from '../hooks/usePageTitle'

// Process: clickable timeline, engagement models and FAQ
export default function Process() {
  const { t } = usePreferences()
   usePageTitle('Process')  
  const [active, setActive] = useState(0) // index of the phase currently shown
  const step = steps[active]

  return (
    <main>
      <section className="section">
        <div className="container">
          <p className="eyebrow">{t("Process")}</p>
          <h1>{t("How a project with Blade works.")}</h1>
          <p className="process__lead">{t("No surprises. Here is what happens at each stage, what we need from you, and what you receive.")} </p>

          <div className="timeline">
            <ol className="timeline__tabs">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <button
                    className={i === active ? 'is-active' : ''}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                  >
                    <span>{i + 1}</span> {t(s.title)}
                  </button>
                </li>
              ))}
            </ol>

            <div className="timeline__panel">
              <h2>{t(step.title)}</h2>
              <p className="timeline__text">{t(step.text)}</p>
              <div className="timeline__cols">
                <div><h3>{t("What we do")}</h3><p>{t(step.we)}</p></div>
                <div><h3>{t("What you do")}</h3><p>{t(step.you)}</p></div>
                <div><h3>{t("What you receive")}</h3><p>{t(step.get)}</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">{t("Working together")}</p>
          <h2>{t("Three ways to work with us.")}</h2>
          <div className="models">
            {models.map((m) => (
              <article key={m.name}>
                <h3>{t(m.name)}</h3>
                <p className="models__best">{t("Best for:")} {t(m.best)}</p>
                <p>{t(m.how)}</p>
                <ul>{m.points.map((p) => <li key={p}>{t(p)}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq">
          <p className="eyebrow">{t("Questions")}</p>
          <h2>{t("Things people ask before they start.")}</h2>
          {faq.map((item) => (
            <details key={item.q}>
              <summary>{t(item.q)}</summary>
              <p>{t(item.a)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>{t("Ready to start?")}</h2>
          <p>{t("Tell us what you need and we will suggest the best way to work together.")}</p>
          <Link to="/contact" className="btn btn-primary">{t("Start a project")}</Link>
        </div>
      </section>
    </main>
  )
}