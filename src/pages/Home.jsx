import { usePreferences } from '../preferences'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { team } from '../data/team'
import '../styles/home.css'
import { services } from '../data/services'
import { promises } from '../data/promises'
import { steps } from '../data/steps'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

function Choices({label, options, selected, select}) {
  const { t } = usePreferences()
  return <div className="home-choices" role="group" aria-label={t(label)}>
    {options.map((name, index) => <button type="button" key={name}
      aria-pressed={selected === index} onClick={() => select(index)}>{t(name)}</button>)}
  </div>
}

export default function Home() {
  const { t } = usePreferences()
  usePageTitle()
  const [preview, setPreview] = useState(0)
  const [serviceIndex, setService] = useState(0)
  const [phase, setPhase] = useState(0)
  const service = services[serviceIndex]
  const slug = { payments: 'project-two', security: 'project-three', qa: 'project-three' }[service.id] || 'project-one'
  const related = projects.find(project => project.slug === slug)
  return (
    <main className="screens">
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">{t("Custom software for businesses")}</p>
            <h1>{t("Tell us your idea. We design, build, test and secure it.")}</h1>
            <p className="hero__lead">{t("Blade is a team of four software engineers. Every project is handled by specialists in payments, architecture, security and quality, so you get one team instead of four separate vendors.")} </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn-primary">{t("Start a project")}</Link>
              <Link to="/work" className="btn btn-outline">{t("See our work")}</Link>
            </div>
          </div>

          <aside className="hero__team">
            <p className="eyebrow">{t("Explore the Blade website")}</p>
            <div className="home-preview" aria-live="polite">
              {preview === 0 ? <>
                <h2>{t("Find your specialist")}</h2>
                {team.map(member => <div className="preview-person" key={member.name}>
                  <strong>{t(member.name)}</strong><span>{t(member.role)}</span>
                </div>)}
                <Link to="/team" className="link-arrow">{t("Meet the team")}</Link>
              </> : <>
                <h2>{t("Plan your project")}</h2>
                <h3>{t(steps[1].title)}</h3><p>{t(steps[1].text)}</p>
                <p>{t(steps[1].get)}</p>
                <Link to="/process" className="link-arrow">{t("Explore the process")}</Link>
              </>}
            </div>
            <Choices label="Website preview" options={['Find a specialist', 'Plan a project']}
              selected={preview} select={setPreview} />
          </aside>
        </div>
      </section>

            <section className="section">
        <div className="container">
          <p className="eyebrow">{t("What we build")}</p>
          <h2>{t("What do you want to build?")}</h2>
          <Choices label="Choose a service" options={services.map(item => item.title)}
            selected={serviceIndex} select={setService} />
          <article className="home-result" aria-live="polite">
            <p className="eyebrow">{t("Example project")}</p>
            <h3>{t(service.title)}</h3><p>{t(service.example)}</p>
            <Link to={'/work/' + related.slug} className="link-arrow">{t("View {type} case study").replace("{type}", t(related.type))}</Link>
          </article>
          <Link to="/services" className="link-arrow">{t("See all services →")}</Link>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">{t("Why Blade")}</p>
          <h2>{t("Four specialists. One team accountable for the result.")}</h2>
          <div className="promises">
            {promises.map((p) => (
              <article key={p.title}>
                <h3>{t(p.title)}</h3>
                <p>{t(p.text)}</p>
                <span>{t("Owned by")} {t(p.owner)}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
            <section className="section">
        <div className="container">
          <p className="eyebrow">{t("How we work")}</p>
          <h2>{t("A clear process, so you always know what happens next.")}</h2>
          <Choices label="Project phase" options={steps.map(step => step.title)}
            selected={phase} select={setPhase} />
          <div className="home-result" aria-live="polite">
            <h3>{t("What you receive")}</h3>
            <p key={phase} className="phase-answer">{steps[phase].get}</p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">{t("Featured work")}</p>
          <h2>{t("What we have built.")}</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.title} className="project">
                <div className="project__image">{t("Screenshot")}</div>
                <div>
                  <span className="project__type">{t(p.type)}</span>
                  <h3>{t(p.title)}</h3>
                  <p><strong>{t("The problem:")}</strong> {t(p.problem)}</p>
                  <p><strong>{t("The result:")}</strong> {t(p.result)}</p>
                </div>
              </article>
            ))}
          </div>
          <Link to="/work" className="link-arrow">{t("See all work →")}</Link>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>{t("Have an idea or a problem to solve?")}</h2>
          <p>{t("Tell us about it. We reply within two business days, and we are happy to sign an NDA first.")}</p>
          <Link to="/contact" className="btn btn-primary">{t("Start a project")}</Link>
        </div>
      </section>
    </main>
  )
}