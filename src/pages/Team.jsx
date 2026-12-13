import { Link } from 'react-router-dom'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import { assetUrl } from '../utils/assetUrl'
import '../styles/team.css'

function TeamCard({ member }) {
  return (
    <article className="team-card">
      <div className="team-card__portrait" aria-hidden="true">
        {member.photo
          ? <img src={assetUrl(member.photo)} alt="" width="400" height="400" decoding="async" />
          : <span>{member.initials || member.name.charAt(0)}</span>}
      </div>
      <div className="team-card__content">
        <header>
          <p className="team-card__role">{member.role}</p>
          <h2>{member.name}</h2>
        </header>
        <p className="team-card__line">{member.line}</p>
        <details className="team-card__details">
          <summary>What {member.name} works on</summary>
          <div className="team-card__detail-content">
            <h3>On your project</h3>
            <ul>{member.owns.map(item => <li key={item}>{item}</li>)}</ul>
            <h3>Ask about</h3>
            <ul>{member.ask.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </details>
      </div>
    </article>
  )
}

export default function Team() {
  usePageTitle('Team')

  return (
    <main id="main" className="team-page" tabIndex={-1}>
      <section className="page-intro" aria-labelledby="team-heading">
        <div className="container">
          <div className="page-intro__inner">
            <p className="eyebrow">The team</p>
            <h1 id="team-heading">The people who build it.</h1>
            <p>You work directly with four specialists who cover how your software fits together, how it handles money and data, and how it holds up in use.</p>
          </div>
        </div>
      </section>

      <section className="team-roster" aria-label="Team members">
        <div className="container team-grid">
          {team.map(member => <TeamCard key={member.name} member={member} />)}
        </div>
      </section>

      <section className="section team-closing" aria-labelledby="team-closing-heading">
        <div className="container">
          <div className="team-closing__panel">
            <div>
              <h2 id="team-closing-heading">Talk to the people doing the work.</h2>
              <p>Bring a problem or an idea. We’ll ask how things work today and help you scope the next step.</p>
            </div>
            <div className="team-closing__actions">
              <Link to="/contact" className="btn btn-primary">Contact the team</Link>
              <Link to="/process" className="btn btn-secondary">See how we work</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
