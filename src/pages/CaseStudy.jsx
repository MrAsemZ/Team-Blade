import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/casestudy.css'

export default function CaseStudy() {
  const { slug } = useParams()
  const p = projects.find((item) => item.slug === slug)
  usePageTitle(p?.title || 'Project not found')

  if (!p) {
    return (
      <main id="main" className="section">
        <div className="container case__not-found">
          <h1>Project not found</h1>
          <Link to="/work" className="link-arrow"><span className="action-icon" aria-hidden="true">←</span> Back to all work</Link>
        </div>
      </main>
    )
  }

  // Find team members for this project
  const projectTeam = p.team.map((name) => team.find((m) => m.name === name)).filter(Boolean)

  return (
    <main id="main">
      {/* Hero */}
      <section className="section section--case-hero" aria-labelledby="case-title">
        <div className="container">
          <Link to="/work" className="link-arrow case__back"><span className="action-icon" aria-hidden="true">←</span> All work</Link>
          <p className="eyebrow case__eyebrow">{p.type} · {p.kind}</p>
          <h1 id="case-title">{p.title}</h1>

          <ol className="case-flow" aria-label="Example workflow">
            {p.workflow.map(step => <li key={step}>{step}</li>)}
          </ol>
        </div>
      </section>

      {/* Body */}
      <section className="section section--case-body" aria-labelledby="case-body-heading">
        <div className="container">
          <div className="case__grid">
            <div className="case__content">
              <h2 id="case-body-heading">The problem</h2>
              <p>{p.problem}</p>

              <h2>How it could work</h2>
              <p>{p.result}</p>
            </div>

            <aside className="case__sidebar">
              <div className="case__team">
                <h3>Who to talk to</h3>
                <ul>
                  {projectTeam.map((m) => (
                    <li key={m.name} className="case__team-member">
                      <div className="case__team-avatar" style={{ background: `var(--${m.color || 'color-navy-100'})` }}>
                        {m.initials || m.name.charAt(0)}
                      </div>
                      <div>
                        <Link to="/team">{m.name}</Link>
                        <span>{m.role}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case__tech-stack">
                <h3>Possible technologies</h3>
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
          <p>Tell us how your team handles this today and what you’d like to make easier.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Discuss a similar project</Link>
        </div>
      </section>
    </main>
  )
}
