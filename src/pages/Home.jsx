import { Link } from 'react-router-dom'
import { team } from '../data/team'
import '../styles/home.css'
import { services } from '../data/services'
import { promises } from '../data/promises'
import { steps } from '../data/steps'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

// Home: hero with the promise on the left and the<main className="screens"> team on the right
export default function Home() {
   usePageTitle()  
  return (
    <main className="screens">
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">Custom software for businesses</p>
            <h1>Tell us your idea. We design, build, test and secure it.</h1>
            <p className="hero__lead">
              Blade is a team of four software engineers. Every project is
              handled by specialists in payments, architecture, security and
              quality, so you get one team instead of four separate vendors.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn-primary">Start a project</Link>
              <Link to="/work" className="btn btn-outline">See our work</Link>
            </div>
          </div>

          <aside className="hero__team">
            <p className="eyebrow">Who you will work with</p>
            <ul>
              {team.map((member) => (
                <li key={member.name}>
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                  <p>{member.line}</p>
                </li>
              ))}
            </ul>
            <Link to="/team" className="hero__more">Meet the team →</Link>
          </aside>
        </div>
      </section>

            <section className="section">
        <div className="container">
          <p className="eyebrow">What we build</p>
          <h2>Software that solves a real business problem.</h2>
          <ol className="service-list">
            {services.map((s, i) => (
              <li key={s.title}>
                <span className="service-list__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/services" className="link-arrow">See all services →</Link>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">Why Blade</p>
          <h2>Four specialists. One team accountable for the result.</h2>
          <div className="promises">
            {promises.map((p) => (
              <article key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span>Owned by {p.owner}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
            <section className="section">
        <div className="container">
          <p className="eyebrow">How we work</p>
          <h2>A clear process, so you always know what happens next.</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span>Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">Featured work</p>
          <h2>What we have built.</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.title} className="project">
                <div className="project__image">Screenshot</div>
                <div>
                  <span className="project__type">{p.type}</span>
                  <h3>{p.title}</h3>
                  <p><strong>The problem:</strong> {p.problem}</p>
                  <p><strong>The result:</strong> {p.result}</p>
                </div>
              </article>
            ))}
          </div>
          <Link to="/work" className="link-arrow">See all work →</Link>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Have an idea or a problem to solve?</h2>
          <p>Tell us about it. We reply within two business days, and we are happy to sign an NDA first.</p>
          <Link to="/contact" className="btn btn-primary">Start a project</Link>
        </div>
      </section>
    </main>
  )
}