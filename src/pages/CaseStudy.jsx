import { usePreferences } from '../preferences'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/casestudy.css'

const base = import.meta.env.BASE_URL

export default function CaseStudy() {
  const { t, language } = usePreferences()
  const { slug } = useParams()
  const p = projects.find((item) => item.slug === slug)

  usePageTitle(p?.title ?? 'Project not found')

  if (!p) {
    return (
      <main className="section">
<<<<<<< HEAD
        <div className="container">
          <h1>{t("Project not found")}</h1>
          <Link to="/work" className="link-arrow">{t("← Back to all work")}</Link>
=======
        <div className="container case__not-found">
          <h1>Project not found</h1>
          <Link to="/work" className="link-arrow">← Back to all work</Link>
>>>>>>> d98b4f5 (test)
        </div>
      </main>
    )
  }

  usePageTitle(p.title)

  // Find team members for this project
  const projectTeam = p.team.map((name) => team.find((m) => m.name === name)).filter(Boolean)

  return (
<<<<<<< HEAD
    <main className="section">
      <div className="container case">
        <Link to="/work" className="link-arrow">{t("← All work")}</Link>
        <p className="eyebrow case__eyebrow">{t(p.type)} · {t(p.kind)}</p>
        <h1>{t(p.title)}</h1>
        <Shot src={p.image} alt={p.title} />

        <div className="case__body">
          <h2>{t("The problem")}</h2>
          <p>{t(p.problem)}</p>
          <h2>{t("Our approach")}</h2>
          <p>{t(p.approach)}</p>
          <h2>{t("What we built")}</h2>
          <p>{t(p.solution)}</p>
          <h2>{t("Results")}</h2>
          <ul>{p.results.map((r) => <li key={r}>{t(r)}</li>)}</ul>
          <h2>{t("Who worked on it")}</h2>
          <p>{p.team.map(t).join(language === 'ar' ? '، ' : ', ')}</p>

          <details>
            <summary>{t("For technical teams")}</summary>
            <ul>{p.tech.map((item) => <li key={item}>{t(item)}</li>)}</ul>
          </details>
        </div>
      </div>

      <section className="cta">
        <div className="container">
          <h2>{t("Have a similar problem?")}</h2>
          <Link to="/contact" className="btn btn-primary">{t("Start a project")}</Link>
=======
    <main>
      {/* Hero */}
      <section className="section section--case-hero" aria-labelledby="case-title">
        <div className="container">
          <Link to="/work" className="link-arrow case__back">← All work</Link>
          <p className="eyebrow case__eyebrow">{p.type} · {p.kind}</p>
          <h1 id="case-title">{p.title}</h1>

          {p.metrics && (
            <div className="case__metrics" aria-label="Key metrics">
              {Object.entries(p.metrics).map(([key, value]) => (
                <div key={key} className="metric">
                  <span className="metric__value">{value}</span>
                  <span className="metric__label">{key.replace(/_/g, ' ')}</span>
                </div>
              ))}
            </div>
          )}

          <div className="case__hero-image" style={{ backgroundImage: `url(${base}${p.image})` }} aria-hidden="true" />
        </div>
      </section>

      {/* Body */}
      <section className="section section--case-body" aria-labelledby="case-body-heading">
        <div className="container">
          <div className="case__grid">
            <div className="case__content">
              <h2 id="case-body-heading">The problem</h2>
              <p>{p.problem}</p>

              <h2>Our approach</h2>
              <p>{p.approach}</p>

              <h2>What we built</h2>
              <p>{p.solution}</p>

              <h2>Results</h2>
              <ul className="case__results">
                {p.results.map((r) => <li key={r}>{r}</li>)}
              </ul>

              {p.tech && (
                <details className="case__tech">
                  <summary>For technical teams</summary>
                  <ul>
                    {p.tech.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </details>
              )}
            </div>

            <aside className="case__sidebar">
              <div className="case__team">
                <h3>Team</h3>
                <ul>
                  {projectTeam.map((m) => (
                    <li key={m.name} className="case__team-member">
                      <div className="case__team-avatar" style={{ background: `var(--${m.color || 'color-navy-100'})` }}>
                        {m.initials || m.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{m.name}</strong>
                        <span>{m.role.split('—')[0].trim()}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case__tech-stack">
                <h3>Tech stack</h3>
                <ul>
                  {p.tech?.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="cta-heading">
        <div className="container">
          <h2 id="cta-heading">Have a similar problem?</h2>
          <p>We apply the same rigor to every project. Tell us what you are working on.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Start a project</Link>
>>>>>>> d98b4f5 (test)
        </div>
      </section>
    </main>
  )
}