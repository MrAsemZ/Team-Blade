import { usePreferences } from '../preferences'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import '../styles/services.css'
import { usePageTitle } from '../hooks/usePageTitle'


// Services: one block per service with outcome, deliverables, example and a technical section
export default function Services() {
  const { t } = usePreferences()
   usePageTitle('Services')  
  return (
    <main>
      <section className="section">
        <div className="container">
          <p className="eyebrow">{t("Services")}</p>
          <h1>{t("What we can build for you.")}</h1>
          <p className="services__lead">{t("Whether you have a new idea or software that needs fixing, we cover the whole job: design, build, test and security. Pick what you need, or tell us the problem and we will recommend the rest.")} </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className="service">
          <div className="container service__grid">
            <div>
              <span className="service__num">0{i + 1}</span>
              <h2>{t(s.title)}</h2>
              <p className="service__text">{t(s.text)}</p>
              <Link to="/contact" className="btn btn-outline">{t("Talk about this")}</Link>
            </div>

            <div>
              <h3>{t("What you get")}</h3>
              <ul>{s.gets.map((g) => <li key={g}>{t(g)}</li>)}</ul>

              <h3>{t("For example")}</h3>
              <p>{t(s.example)}</p>

              <details>
                <summary>{t("For technical teams")}</summary>
                <ul>{s.tech.map((item) => <li key={item}>{t(item)}</li>)}</ul>
              </details>
            </div>
          </div>
        </section>
      ))}

      <section className="cta">
        <div className="container">
          <h2>{t("Not sure what you need?")}</h2>
          <p>{t("Describe the problem in plain words. We will tell you honestly what would help.")}</p>
          <Link to="/contact" className="btn btn-primary">{t("Start a project")}</Link>
        </div>
      </section>
    </main>
  )
}