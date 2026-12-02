import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import { assetUrl } from '../utils/assetUrl'
import '../styles/team.css'

function TeamCard({ member }) {
  const example = projects.find(project => project.team.includes(member.name))

  return (
    <article className="team-card">
      <div
        className={`team-card__photo ${member.photo ? '' : 'team-card__photo--placeholder'}`}
        style={member.photo
          ? { backgroundImage: `url(${assetUrl(member.photo)})` }
          : { '--portrait-color': `var(--${member.color || 'color-navy-100'})` }}
        aria-hidden="true"
      >
        {!member.photo && <span>{member.initials || member.name.charAt(0)}</span>}
      </div>
      <div className="team-card__content">
        <p className="team-card__role">{member.role}</p>
        <h3 className="team-card__name">{member.name}</h3>
        <p className="team-card__line">{member.line}</p>
        {example && <Link className="link-arrow" to={`/work/${example.slug}`}>{example.title} <span className="action-icon" aria-hidden="true">→</span></Link>}
        <details className="team-card__details">
          <summary>What {member.name} works on</summary>
          <div className="team-card__detail-content">
            <h4>On your project</h4>
            <ul>{member.owns.map((item) => <li key={item}>{item}</li>)}</ul>
            <h4>Ask about</h4>
            <ul>{member.ask.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </details>
      </div>
    </article>
  )
}

export default function Team() {
  usePageTitle('Team')

  return (
    <main id="main">
      <section className="section section--hero" aria-labelledby="team-heading">
        <div className="container">
          <p className="eyebrow">The team</p>
          <h1 id="team-heading">Meet the team behind Blade.</h1>
          <p className="team__lead">
            Four specialists work together on every project. You work directly
            with the engineers building your software.
          </p>
        </div>
      </section>

      <section className="section section--cards" aria-label="Team members">
        <div className="container team-grid">
          {team.map((member) => <TeamCard key={member.name} member={member} />)}
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-heading">
        <div className="container">
          <h2 id="cta-heading">Want to meet us?</h2>
          <p>Get in touch and talk to the team directly.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Contact the team</Link>
        </div>
      </section>
    </main>
  )
}
