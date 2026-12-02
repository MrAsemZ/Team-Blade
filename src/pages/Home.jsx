import { Link } from 'react-router-dom'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/home.css'

const specialties = [
  { name: 'Systems design', x: 78, y: 50 },
  { name: 'Payments', x: 282, y: 50 },
  { name: 'Data security', x: 78, y: 186 },
  { name: 'Testing', x: 282, y: 186 },
]

function BladeConstellation() {
  return (
    <svg className="specialty-map" viewBox="0 0 360 244" role="img"
      aria-label="Systems design, payments, data security and testing work together at Blade">
      {specialties.map(({ name, x, y }) => (
        <g key={name}>
          <line x1={x} y1={y} x2="180" y2="118" stroke="var(--color-text-accent)" strokeWidth="2" />
          <circle cx={x} cy={y} r="10" fill="var(--color-text-accent)" />
          <text x={x} y={y < 118 ? y - 19 : y + 31}>{name}</text>
        </g>
      ))}
      <circle cx="180" cy="118" r="35" fill="#5b4124" />
      <text x="180" y="124" style={{ fill: 'white' }}>Blade</text>
    </svg>
  )
}

export default function Home() {
  usePageTitle()
  return (
    <main id="main">
      <section className="section container studio-intro"><div className="buyer-intro">
        <p className="eyebrow">Custom software for businesses</p>
        <h1>We’re Blade. We build software for businesses.</h1>
        <p>We’re four experienced software engineers. If your staff keep entering the same order in three places, or your customers need a simpler way to book and pay, we can design and build a tool around that job.</p>
        <div className="buyer-actions">
          <Link className="btn btn-primary" to="/work">See our work</Link>
          <Link className="btn btn-outline" to="/contact">Discuss a project</Link>
        </div>
      </div><div className="studio-map"><BladeConstellation /></div></section>
      <section className="section section--tint" aria-labelledby="team-heading">
        <div className="container">
          <h2 id="team-heading">Meet the people who’ll build it with you.</h2>
          <div className="team-introduction">
            <p>Before we build, we agree with you on the scope, timeline, and price. You’ll see working software each week and can give feedback directly to the people building it. At handover, we’ll walk your team through how to run it and provide written guides you can keep.</p>
          </div>
          <ul className="buyer-team">{team.map(member => <li key={member.name}><strong>{member.name}</strong><span>{member.line}</span></li>)}</ul>
          <Link className="link-arrow" to="/team">Meet the engineers <span className="action-icon" aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="cta"><div className="container">
        <h2>Tell us what’s slowing you down.</h2>
        <p>Start with the problem. We’ll discuss what a first phase could look like.</p>
        <div className="buyer-actions"><Link className="btn btn-primary" to="/contact">Discuss a project</Link><Link to="/process">See how projects work <span className="action-icon" aria-hidden="true">→</span></Link></div>
      </div></section>
    </main>
  )
}
