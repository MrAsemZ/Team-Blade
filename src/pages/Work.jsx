import { usePreferences } from '../preferences'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import Shot from '../components/Shot'
import '../styles/work.css'
import { usePageTitle } from '../hooks/usePageTitle'

const types = ['All', ...new Set(projects.map((p) => p.type))] // unique project types for the filter buttons

// Work: filterable list of projects, each card opens its case study
export default function Work() {
  const { t } = usePreferences()
   usePageTitle('Work')  
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((p) => p.type === active)

  return (
    <main className="section">
      <div className="container">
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
            </button>
          ))}
        </div>

        <div className="work__list">
          {shown.map((p) => (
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
          ))}
        </div>
      </div>
    </main>
  )
}