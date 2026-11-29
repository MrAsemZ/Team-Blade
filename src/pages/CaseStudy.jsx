import { usePreferences } from '../preferences'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import Shot from '../components/Shot'
import '../styles/work.css'
import { usePageTitle } from '../hooks/usePageTitle'

// CaseStudy: one project in detail, found by the :slug in the address
export default function CaseStudy() {
  const { t, language } = usePreferences()
  const { slug } = useParams()
  const p = projects.find((item) => item.slug === slug)

  usePageTitle(p?.title ?? 'Project not found')

  if (!p) {
    return (
      <main className="section">
        <div className="container">
          <h1>{t("Project not found")}</h1>
          <Link to="/work" className="link-arrow">{t("← Back to all work")}</Link>
        </div>
      </main>
    )
  }

  return (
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
        </div>
      </section>
    </main>
  )
}