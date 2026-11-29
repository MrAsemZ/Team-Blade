<<<<<<< HEAD
import { usePreferences } from '../preferences'
=======
import { useState } from 'react'
>>>>>>> d98b4f5 (test)
import { Link } from 'react-router-dom'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/team.css'

const base = import.meta.env.BASE_URL

// SVG Icons
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
)
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.24-3.423 3.006-7.797-8.127-8.18 8.533-3.314-3.245L3.258 2.25h3.384l6.173 7.168 6.248-7.168h3.3z"/></svg>
)

const specialties = [
  { key: 'arch', label: 'Architecture', icon: '⬢', color: 'var(--color-navy-600)' },
  { key: 'payments', label: 'Payments', icon: '💳', color: 'var(--color-amber-600)' },
  { key: 'security', label: 'Security', icon: '🔐', color: 'var(--color-emerald-600)' },
  { key: 'qa', label: 'Quality', icon: '✓', color: 'var(--color-teal-600)' },
]

function TeamCard({ member }) {
  const [flipped, setFlipped] = useState(false)
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setFlipped(!flipped)
    }
  }

  return (
    <article className={`team-card ${flipped ? 'flipped' : ''}`} tabIndex={0} onClick={() => !reducedMotion && setFlipped(!flipped)} onKeyDown={handleKeyDown} role="button" aria-pressed={flipped} aria-label={`${member.name} — ${flipped ? 'Show photo' : 'Show details'}`}>
      <div className="team-card__inner" style={{ transition: reducedMotion ? 'none' : 'transform var(--duration-slower) var(--ease-spring)' }}>
        {/* Front — Photo & Name */}
        <div className="team-card__face team-card__front">
          <div className="team-card__photo" style={{ backgroundImage: `url(${base}${member.photo})` }} aria-hidden="true" />
          <div className="team-card__info">
            <p className="team-card__role">{member.role.split('—')[0].trim()}</p>
            <h3 className="team-card__name">{member.name}</h3>
            <span className="team-card__flip-hint">Click to learn more</span>
          </div>
          <div className="team-card__specialty" style={{ '--specialty-color': member.color || 'var(--color-navy-600)' }}>
            {specialties.find(s => member.role.toLowerCase().includes(s.key))?.icon || '⬢'}
          </div>
        </div>

        {/* Back — Details */}
        <div className="team-card__face team-card__back">
          <div className="team-card__back-content">
            <h3 className="team-card__name">{member.name}</h3>
            <p className="team-card__role">{member.role}</p>
            <p className="team-card__line">{member.line}</p>

            <div className="team-card__section">
              <h4>On your project, {member.name.split(' ')[0]} owns</h4>
              <ul>
                {member.owns.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className="team-card__section">
              <h4>Ask {member.name.split(' ')[0]} about</h4>
              <ul>
                {member.ask.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className="team-card__links">
              {member.github && (
                <a href={member.github} target="_blank" rel="noopener noreferrer" className="team-card__link" aria-label={`${member.name} on GitHub`}>
                  <GitHubIcon />
                </a>
              )}
              {member.linkedin && (
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-card__link" aria-label={`${member.name} on LinkedIn`}>
                  <LinkedInIcon />
                </a>
              )}
            </div>
            <span className="team-card__flip-hint">Click to return</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Team() {
<<<<<<< HEAD
  const { t } = usePreferences()
   usePageTitle('Team')  
=======
  usePageTitle('Team')

>>>>>>> d98b4f5 (test)
  return (
    <main>
      {/* Hero section */}
      <section className="section section--hero" aria-labelledby="team-heading">
        <div className="container">
<<<<<<< HEAD
          <p className="eyebrow">{t("The team")}</p>
          <h1>{t("Four people. Four specialties. One shared responsibility for your project.")}</h1>
          <p className="team__lead">{t("We are friends and engineers who chose to build software together. On every project you work directly with the people below, not with a sales team.")} </p>
        </div>
      </section>

      {team.map((m) => (
        <section key={m.name} className="member">
          <div className="container member__grid">
            <Portrait name={m.name} src={m.photo} />
            <div>
              <p className="eyebrow">{t(m.role)}</p>
              <h2>{t(m.name)}</h2>
              <p className="member__line">{t(m.line)}</p>
              <p>{t(m.bio)}</p>

              <h3>{t("On your project,")} {t(m.name)} {t("owns")}</h3>
              <ul>{m.owns.map((item) => <li key={item}>{t(item)}</li>)}</ul>

              <h3>{t("Ask")} {t(m.name)} {t("about")}</h3>
              <ul>{m.ask.map((item) => <li key={item}>{t(item)}</li>)}</ul>
            </div>
          </div>
        </section>
      ))}

      <section className="cta">
        <div className="container">
          <h2>{t("Want to meet us?")}</h2>
          <p>{t("Book a short call and talk to the team directly.")}</p>
          <Link to="/contact" className="btn btn-primary">{t("Start a project")}</Link>
=======
          <p className="eyebrow">The team</p>
          <h1 id="team-heading">Four people. Four specialties. One shared responsibility for your project.</h1>
          <p className="team__lead">
            We are friends and engineers who chose to build software together.
            On every project you work directly with the people below, not with
            a sales team.
          </p>
        </div>
      </section>

      {/* Team cards grid */}
      <section className="section section--cards" aria-label="Team members">
        <div className="container">
          <div className="team-grid">
            {team.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Specialties legend */}
      <section className="section section--specialties" aria-labelledby="specialties-heading">
        <div className="container">
          <h2 id="specialties-heading" className="visually-hidden">Our specialties</h2>
          <div className="specialties-grid">
            {specialties.map((s) => (
              <div key={s.key} className="specialty-pill" style={{ '--specialty-color': s.color }}>
                <span className="specialty-pill__icon">{s.icon}</span>
                <span className="specialty-pill__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="cta-heading">
        <div className="container">
          <h2 id="cta-heading">Want to meet us?</h2>
          <p>Book a short call and talk to the team directly.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Start a project</Link>
>>>>>>> d98b4f5 (test)
        </div>
      </section>
    </main>
  )
}