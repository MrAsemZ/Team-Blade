import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import Shot from '../components/Shot'
import '../styles/work.css'
import { usePageTitle } from '../hooks/usePageTitle'

const types = ['All', ...new Set(projects.map((p) => p.type))] // unique project types for the filter buttons

// Work: filterable list of projects, each card opens its case study
export default function Work() {
   usePageTitle('Work')  
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((p) => p.type === active)

  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Work</p>
        <h1>Things we have built.</h1>
        <p className="work__lead">
          Each project starts with a real problem. Open one to see how we
          approached it and what changed.
        </p>

        <div className="filters">
          {types.map((t) => (
            <button
              key={t}
              className={t === active ? 'filters__btn is-active' : 'filters__btn'}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="work__list">
          {shown.map((p) => (
            <Link key={p.slug} to={`/work/${p.slug}`} className="work-card">
              <Shot src={p.image} alt={p.title} />
              <div>
                <span className="work-card__meta">{p.type} · {p.kind}</span>
                <h3>{p.title}</h3>
                <p><strong>The problem:</strong> {p.problem}</p>
                <p><strong>The result:</strong> {p.result}</p>
                <span className="link-arrow">Read the case study →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}