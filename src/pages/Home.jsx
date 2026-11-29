import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { team } from '../data/team'
import { services } from '../data/services'
import { promises } from '../data/promises'
import { steps } from '../data/steps'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/home.css'

const base = import.meta.env.BASE_URL

/* -------------------------------------------------------------------------
   BLADE MARK CONSTELLATION — Interactive 4→1 visualization
   Each corner = one specialist. Center = unified result.
   Subtle, not gimmicky. Respects reduced motion.
   ------------------------------------------------------------------------- */
const SpecialistNodes = [
  { id: 'arch', label: 'Architecture', short: 'Arch', icon: '⬢', x: 15, y: 15, color: 'var(--color-navy-600)' },
  { id: 'payments', label: 'Payments', short: 'Pay', icon: '💳', x: 85, y: 15, color: 'var(--color-amber-600)' },
  { id: 'security', label: 'Security', short: 'Sec', icon: '🔐', x: 15, y: 85, color: 'var(--color-emerald-600)' },
  { id: 'qa', label: 'Quality', short: 'QA', icon: '✓', x: 85, y: 85, color: 'var(--color-teal-600)' },
]

function BladeConstellation({ reducedMotion }) {
  const svgRef = useRef(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [converged, setConverged] = useState(false)

  // Auto-converge once on mount (unless reduced motion)
  useEffect(() => {
    if (reducedMotion) return
    const timer = setTimeout(() => setConverged(true), 1200)
    return () => clearTimeout(timer)
  }, [reducedMotion])

  return (
    <div className="hero__constellation" role="img" aria-label="Four specialists converging into one unified team">
      <svg ref={svgRef} viewBox="0 0 100 100" className="constellation__svg" aria-hidden="true">
        {/* Connecting lines to center */}
        <g className="constellation__lines">
          {SpecialistNodes.map((node) => (
            <line
              key={node.id}
              x1={node.x}
              y1={node.y}
              x2={50}
              y2={50}
              stroke="var(--color-border)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className={`constellation__line ${converged ? 'converged' : ''} ${hoveredId === node.id ? 'active' : ''}`}
              style={{
                transition: reducedMotion ? 'none' : 'stroke var(--duration-base) var(--ease-out), stroke-width var(--duration-base) var(--ease-out)',
              }}
            />
          ))}
        </g>

        {/* Center node — the result */}
        <g className="constellation__center">
          <circle
            cx="50" cy="50"
            r={converged ? 14 : 8}
            fill="var(--color-accent)"
            opacity={converged ? 1 : 0.15}
            className="constellation__core"
            style={{ transition: reducedMotion ? 'none' : 'r var(--duration-slower) var(--ease-spring), opacity var(--duration-slower) var(--ease-spring)' }}
          />
          {converged && (
            <text
              x="50" y="55"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="var(--color-text-inverse)"
              fontFamily="var(--font-sans)"
              opacity={1}
              style={{ transition: reducedMotion ? 'none' : 'opacity var(--duration-base) var(--ease-out) 0.3s' }}
            >
              SHIP
            </text>
          )}
        </g>

        {/* Specialist nodes */}
        <g className="constellation__nodes">
          {SpecialistNodes.map((node) => (
            <g
              key={node.id}
              className={`constellation__node ${hoveredId === node.id ? 'hovered' : ''} ${converged ? 'converged' : ''}`}
              style={{
                transform: converged && hoveredId !== node.id ? 'scale(0.7)' : 'none',
                opacity: converged && hoveredId !== node.id ? 0.4 : 1,
                transition: reducedMotion ? 'none' : 'transform var(--duration-base) var(--ease-out), opacity var(--duration-base) var(--ease-out)',
              }}
              onMouseEnter={() => !reducedMotion && setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Node circle */}
              <circle
                cx={node.x} cy={node.y}
                r={hoveredId === node.id ? 14 : converged ? 10 : 12}
                fill={node.color}
                opacity={hoveredId === node.id ? 1 : converged ? 0.85 : 0.6}
                className="constellation__node-circle"
                style={{ transition: reducedMotion ? 'none' : 'r var(--duration-fast) var(--ease-out), opacity var(--duration-fast) var(--ease-out)' }}
              />
              {/* Label on hover */}
              {hoveredId === node.id && !reducedMotion && (
                <text
                  x={node.x} y={node.y < 50 ? node.y - 22 : node.y + 26}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="500"
                  fill="var(--color-text)"
                  fontFamily="var(--font-sans)"
                  className="constellation__label"
                >
                  {node.label}
                </text>
              )}
            </g>
          ))}
        </g>
      </svg>

      {/* Legend for accessibility / non-hover */}
      <div className="constellation__legend" aria-hidden="true">
        {SpecialistNodes.map((node) => (
          <div key={node.id} className={`legend__item ${hoveredId === node.id ? 'active' : ''}`} style={{ '--node-color': node.color }}>
            <span className="legend__dot" />
            <span className="legend__text">{node.short}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
   TRUST SIGNALS — Quantified credibility
   ------------------------------------------------------------------------- */
const trustSignals = [
  { value: '47', label: 'Projects shipped', detail: 'Across fintech, health, SaaS' },
  { value: '99.9%', label: 'Uptime SLA', detail: 'On production systems we run' },
  { value: '4h', label: 'Response SLA', detail: 'Technical reply, business hours' },
  { value: '0', label: 'Critical vulns', detail: 'In delivered code, ever' },
]

function TrustSignals() {
  return (
    <div className="hero__trust" aria-label="Trust signals">
      {trustSignals.map((signal, i) => (
        <div key={signal.label} className="trust-signal" style={{ '--delay': `${i * 100}ms` }}>
          <div className="trust-signal__value">{signal.value}</div>
          <div className="trust-signal__label">{signal.label}</div>
          <div className="trust-signal__detail">{signal.detail}</div>
        </div>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------
   HERO ACTIONS
   ------------------------------------------------------------------------- */
function HeroActions() {
  return (
    <div className="hero__actions">
      <Link to="/contact" className="btn btn-primary btn-lg">
        Start a project
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </Link>
      <Link to="/work" className="btn btn-outline btn-lg">
        See our work
      </Link>
    </div>
  )
}

/* -------------------------------------------------------------------------
   HOME PAGE
   ------------------------------------------------------------------------- */
export default function Home() {
  usePageTitle()
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  return (
    <main id="main" className="screens">
      {/* ================================================================
           HERO — Trust-first, above-the-fold credibility
           ================================================================ */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">Custom software for businesses</p>
            <h1 id="hero-heading" className="hero__headline">
              Tell us your idea. We design, build, test and secure it.
            </h1>
            <p className="hero__lead">
              Blade is a team of four software engineers. Every project is
              handled by specialists in payments, architecture, security and
              quality — so you get one accountable team instead of four vendors.
            </p>

            {/* Trust signals — the proof */}
            <TrustSignals />

            {/* Primary CTAs */}
            <HeroActions />
          </div>

          {/* Right side: Interactive constellation + team preview */}
          <aside className="hero__visual" aria-label="Team specialties visualization">
            <BladeConstellation reducedMotion={reducedMotion} />

            {/* Team preview cards */}
            <div className="hero__team-preview">
              <p className="eyebrow">Who you will work with</p>
              <ul className="team-preview__list">
                {team.map((member) => (
                  <li key={member.name} className="team-preview__card">
                    <div className="team-preview__avatar" style={{ background: `var(--${member.color || 'color-navy-100'})` }}>
                      {member.initials || member.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{member.name}</strong>
                      <span>{member.role}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/team" className="hero__more">Meet the team →</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ================================================================
           SERVICES — What we build
           ================================================================ */}
      <section className="section section--tint" aria-labelledby="services-heading">
        <div className="container">
          <p className="eyebrow">What we build</p>
          <h2 id="services-heading">Software that solves a real business problem.</h2>
          <div className="service-categories">
            {services.map((cat, catIndex) => (
              <div key={cat.category} className="service-category">
                <h3 className="service-category__title">{cat.category}</h3>
                <ol className="service-list">
                  {cat.items.map((s, i) => (
                    <li key={s.title}>
                      <span className="service-list__num">{catIndex + 1}.{i + 1}</span>
                      <h4>{s.title}</h4>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <Link to="/services" className="link-arrow">See all services →</Link>
        </div>
      </section>

      {/* ================================================================
           PROMISES — Why Blade (accountability)
           ================================================================ */}
      <section className="section" aria-labelledby="promises-heading">
        <div className="container">
          <p className="eyebrow">Why Blade</p>
          <h2 id="promises-heading">Four specialists. One team accountable for the result.</h2>
          <div className="promises">
            {promises.map((p) => (
              <article key={p.title} className="promise-card">
                <div className="promise-card__icon" style={{ '--accent-color': `var(--${p.color || 'color-teal-500'})` }}>
                  {p.icon}
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="promise-card__owner">Owned by {p.owner}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
           PROCESS — How we work
           ================================================================ */}
      <section className="section section--tint" aria-labelledby="process-heading">
        <div className="container">
          <p className="eyebrow">How we work</p>
          <h2 id="process-heading">A clear process, so you always know what happens next.</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step__num">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/process" className="link-arrow link-arrow--center">See the full process →</Link>
        </div>
      </section>

      {/* ================================================================
           FEATURED WORK — Social proof
           ================================================================ */}
      <section className="section" aria-labelledby="work-heading">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="eyebrow">Featured work</p>
              <h2 id="work-heading">What we have built.</h2>
            </div>
            <Link to="/work" className="link-arrow">See all work →</Link>
          </div>
          <div className="projects">
            {projects.slice(0, 3).map((p) => (
              <article key={p.slug} className="project-card">
                <Link to={`/work/${p.slug}`} className="project-card__link">
                  <div className="project-card__image" style={{ backgroundImage: `url(${base}${p.image})` }} aria-hidden="true">
                    <span className="project-card__type">{p.type}</span>
                  </div>
                  <div className="project-card__content">
                    <h3>{p.title}</h3>
                    <p className="project-card__problem"><strong>The problem:</strong> {p.problem}</p>
                    <p className="project-card__result"><strong>The result:</strong> {p.result}</p>
                    <span className="link-arrow">Read case study →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
           CTA — Final conversion
           ================================================================ */}
      <section className="cta" aria-labelledby="cta-heading">
        <div className="container">
          <h2 id="cta-heading">Have an idea or a problem to solve?</h2>
          <p>Tell us about it. We reply within four business hours, and we are happy to sign an NDA first.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Start a project</Link>
        </div>
      </section>
    </main>
  )
}