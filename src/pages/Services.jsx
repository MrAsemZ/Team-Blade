import { Link } from 'react-router-dom'
import { services } from '../data/services'
import '../styles/services.css'
import { usePageTitle } from '../hooks/usePageTitle'


// Services: one block per service with outcome, deliverables, example and a technical section
export default function Services() {
   usePageTitle('Services')  
  return (
    <main>
      <section className="section">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1>What we can build for you.</h1>
          <p className="services__lead">
            Whether you have a new idea or software that needs fixing, we
            cover the whole job: design, build, test and security. Pick what
            you need, or tell us the problem and we will recommend the rest.
          </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className="service">
          <div className="container service__grid">
            <div>
              <span className="service__num">0{i + 1}</span>
              <h2>{s.title}</h2>
              <p className="service__text">{s.text}</p>
              <Link to="/contact" className="btn btn-outline">Talk about this</Link>
            </div>

            <div>
              <h3>What you get</h3>
              <ul>{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>

              <h3>For example</h3>
              <p>{s.example}</p>

              <details>
                <summary>For technical teams</summary>
                <ul>{s.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              </details>
            </div>
          </div>
        </section>
      ))}

      <section className="cta">
        <div className="container">
          <h2>Not sure what you need?</h2>
          <p>Describe the problem in plain words. We will tell you honestly what would help.</p>
          <Link to="/contact" className="btn btn-primary">Start a project</Link>
        </div>
      </section>
    </main>
  )
}