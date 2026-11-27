import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import Shot from '../components/Shot'
import '../styles/work.css'
import { usePageTitle } from '../hooks/usePageTitle'

// CaseStudy: one project in detail, found by the :slug in the address
export default function CaseStudy() {
  const { slug } = useParams()
  const p = projects.find((item) => item.slug === slug)

  if (!p) {
    return (
      <main className="section">
        <div className="container">
          <h1>Project not found</h1>
          <Link to="/work" className="link-arrow">← Back to all work</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="section">
      <div className="container case">
        <Link to="/work" className="link-arrow">← All work</Link>
        <p className="eyebrow case__eyebrow">{p.type} · {p.kind}</p>
        <h1>{p.title}</h1>
        <Shot src={p.image} alt={p.title} />

        <div className="case__body">
          <h2>The problem</h2>
          <p>{p.problem}</p>
          <h2>Our approach</h2>
          <p>{p.approach}</p>
          <h2>What we built</h2>
          <p>{p.solution}</p>
          <h2>Results</h2>
          <ul>{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
          <h2>Who worked on it</h2>
          <p>{p.team.join(', ')}</p>

          <details>
            <summary>For technical teams</summary>
            <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </details>
        </div>
      </div>

      <section className="cta">
        <div className="container">
          <h2>Have a similar problem?</h2>
          <Link to="/contact" className="btn btn-primary">Start a project</Link>
        </div>
      </section>
    </main>
  )
}