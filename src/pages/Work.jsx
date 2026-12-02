import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/work.css'

const types = ['All', ...new Set(projects.map((p) => p.type))]

export default function Work() {
  usePageTitle('Work')
  const [active, setActive] = useState('All')

  const shown = useMemo(() =>
    active === 'All' ? projects : projects.filter((p) => p.type === active),
    [active]
  )

  return (
    <main id="main" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="eyebrow">Work</p>
            <h1>Software project examples.</h1>
            <p className="work__lead">
              Explore example workflows and meet the engineers who can help.
            </p>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by type">
          {types.map((t) => (
            <button
              key={t}
              className={`filters__btn ${t === active ? 'is-active' : ''}`}
              onClick={() => setActive(t)}
              aria-pressed={t === active}
            >
              {t}
              <span className="filters__count">
                {projects.filter((p) => t === 'All' || p.type === t).length}
              </span>
            </button>
          ))}
        </div>

        <div className="work__list" role="list">
          {shown.map((p) => (
            <article key={p.slug} className="work-card">
              <Link to={`/work/${p.slug}`} className="work-card__link">
                <div className={`work-card__image project-visual project-visual--${p.slug}`} aria-hidden="true">
                  <span className="project-visual__label">{p.visualLabel}</span>
                  <span className="work-card__type">{p.type}</span>
                  <span className="work-card__kind">{p.kind}</span>
                </div>
                <div className="work-card__content">
                  <h3>{p.title}</h3>
                  <p className="work-card__problem"><strong>The problem:</strong> {p.problem}</p>
                  <p className="work-card__result"><strong>Approach:</strong> {p.result}</p>
                  <div className="work-card__meta">
                    <span className="link-arrow">Explore workflow <span className="action-icon" aria-hidden="true">→</span></span>
                    <span className="work-card__team">
                      {p.team.slice(0, 2).join(', ')}
                      {p.team.length > 2 && ` +${p.team.length - 2}`}
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {shown.length === 0 && (
          <p className="work__empty">No projects match this filter.</p>
        )}
      </div>
    </main>
  )
}
