<<<<<<< HEAD
import { usePreferences } from '../preferences'
import { useState } from 'react'
=======
import { useState, useMemo } from 'react'
>>>>>>> d98b4f5 (test)
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/work.css'

const types = ['All', ...new Set(projects.map((p) => p.type))]
const base = import.meta.env.BASE_URL

export default function Work() {
<<<<<<< HEAD
  const { t } = usePreferences()
   usePageTitle('Work')  
=======
  usePageTitle('Work')
>>>>>>> d98b4f5 (test)
  const [active, setActive] = useState('All')

  const shown = useMemo(() =>
    active === 'All' ? projects : projects.filter((p) => p.type === active),
    [active]
  )

  return (
    <main className="section">
      <div className="container">
<<<<<<< HEAD
        <p className="eyebrow">{t("Work")}</p>
        <h1>{t("Things we have built.")}</h1>
        <p className="work__lead">{t("Each project starts with a real problem. Open one to see how we approached it and what changed.")} </p>

        <div className="filters">
          {types.map((item) => (
            <button
              key={item}
              className={item === active ? 'filters__btn is-active' : 'filters__btn'}
              onClick={() => setActive(item)}
            >
              {t(item)}
=======
        <div className="section__header">
          <div>
            <p className="eyebrow">Work</p>
            <h1>Things we have built.</h1>
            <p className="work__lead">
              Each project starts with a real problem. Open one to see how we
              approached it and what changed.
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
>>>>>>> d98b4f5 (test)
            </button>
          ))}
        </div>

        <div className="work__list" role="list">
          {shown.map((p) => (
<<<<<<< HEAD
            <Link key={p.slug} to={`/work/${p.slug}`} className="work-card">
              <Shot src={p.image} alt={p.title} />
              <div>
                <span className="work-card__meta">{t(p.type)} · {t(p.kind)}</span>
                <h3>{t(p.title)}</h3>
                <p><strong>{t("The problem:")}</strong> {t(p.problem)}</p>
                <p><strong>{t("The result:")}</strong> {t(p.result)}</p>
                <span className="link-arrow">{t("Read the case study →")}</span>
              </div>
            </Link>
=======
            <article key={p.slug} className="work-card">
              <Link to={`/work/${p.slug}`} className="work-card__link">
                <div className="work-card__image" style={{ backgroundImage: `url(${base}${p.image})` }} aria-hidden="true">
                  <span className="work-card__type">{p.type}</span>
                  <span className="work-card__kind">{p.kind}</span>
                </div>
                <div className="work-card__content">
                  <h3>{p.title}</h3>
                  <p className="work-card__problem"><strong>The problem:</strong> {p.problem}</p>
                  <p className="work-card__result"><strong>The result:</strong> {p.result}</p>
                  <div className="work-card__meta">
                    <span className="link-arrow">Read case study →</span>
                    <span className="work-card__team">
                      {p.team.slice(0, 2).map((name) => name.charAt(0)).join('')}
                      {p.team.length > 2 && ` +${p.team.length - 2}`}
                    </span>
                  </div>
                </div>
              </Link>
            </article>
>>>>>>> d98b4f5 (test)
          ))}
        </div>

        {shown.length === 0 && (
          <p className="work__empty">No projects match this filter.</p>
        )}
      </div>
    </main>
  )
}