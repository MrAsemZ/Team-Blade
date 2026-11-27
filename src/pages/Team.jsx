import { Link } from 'react-router-dom'
import { team } from '../data/team'
import Portrait from '../components/Portrait'
import '../styles/team.css'
import { usePageTitle } from '../hooks/usePageTitle'

// Team: one large section per member, photo side alternates
export default function Team() {
   usePageTitle('Team')  
  return (
    <main>
      <section className="section">
        <div className="container">
          <p className="eyebrow">The team</p>
          <h1>Four people. Four specialties. One shared responsibility for your project.</h1>
          <p className="team__lead">
            We are friends and engineers who chose to build software together.
            On every project you work directly with the people below, not with
            a sales team.
          </p>
        </div>
      </section>

      {team.map((m) => (
        <section key={m.name} className="member">
          <div className="container member__grid">
            <Portrait name={m.name} src={m.photo} />
            <div>
              <p className="eyebrow">{m.role}</p>
              <h2>{m.name}</h2>
              <p className="member__line">{m.line}</p>
              <p>{m.bio}</p>

              <h3>On your project, {m.name} owns</h3>
              <ul>{m.owns.map((item) => <li key={item}>{item}</li>)}</ul>

              <h3>Ask {m.name} about</h3>
              <ul>{m.ask.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </section>
      ))}

      <section className="cta">
        <div className="container">
          <h2>Want to meet us?</h2>
          <p>Book a short call and talk to the team directly.</p>
          <Link to="/contact" className="btn btn-primary">Start a project</Link>
        </div>
      </section>
    </main>
  )
}