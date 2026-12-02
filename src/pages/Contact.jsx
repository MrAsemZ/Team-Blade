import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/contact.css'

const projectTypes = ['Web application', 'Payments or fintech', 'Security review', 'Testing and QA', 'AI feature', 'Not sure yet']
const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+', 'Not sure yet']
const timelines = ['As soon as possible', '1–3 months', '3–6 months', 'Flexible']

export default function Contact() {
  usePageTitle('Contact')
  const [ndaFirst, setNdaFirst] = useState(false)
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    if (data.botcheck) return

    if (!site.web3formsKey) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: site.web3formsKey,
          subject: `New project inquiry from ${data.name}`,
          from_name: 'Blade website',
        }),
      })
      const result = await res.json()
      setStatus(res.ok && result.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <main id="main" className="section">
        <div className="container contact__thanks">
          <p className="eyebrow">Message sent</p>
          <h1>Thanks for telling us about your project.</h1>
          <p>The team will review your inquiry and reply by email.</p>
          <Link to="/" className="btn btn-primary mt-6">Back to home</Link>
        </div>
      </main>
    )
  }

  return (
    <main id="main" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>What are you working on?</h1>
            <p className="contact__lead">
              {site.web3formsKey
                ? 'Share a short description, or request a conversation with the team.'
                : 'Tell the engineering team what you need. We’ll reply by email to clarify the scope and agree on a next step.'}
            </p>
          </div>
        </div>

        <div className="contact__grid">
          {/* Form */}
          {site.web3formsKey ? <form onSubmit={handleSubmit} className="form">
            <h2>Send us your project idea</h2>

            <div className="form__row">
              <label htmlFor="name">
                <span>Your name</span>
                <input id="name" name="name" type="text" required autoComplete="name" />
              </label>
              <label htmlFor="email">
                <span>Email</span>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </label>
            </div>

            <label htmlFor="company">
              <span>Company (optional)</span>
              <input id="company" name="company" type="text" autoComplete="organization" />
            </label>

            <div className="form__row">
              <label htmlFor="project_type">
                <span>What do you need?</span>
                <select id="project_type" name="project_type" defaultValue="" required>
                  <option value="" disabled>Choose one</option>
                  {projectTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>

            <div className="form__row">
              <label htmlFor="budget">
                <span>Budget range (optional)</span>
                <select id="budget" name="budget" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
              <label htmlFor="timeline">
                <span>Timeline (optional)</span>
                <select id="timeline" name="timeline" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {timelines.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>

            <label className="form__check">
              <input type="checkbox" name="nda_first" id="nda_first" checked={ndaFirst} onChange={event => setNdaFirst(event.target.checked)} />
              <span>I would like to sign an NDA before sharing details</span>
            </label>

            <label htmlFor="message">
              <span>{ndaFirst ? "Project overview (optional)" : "Tell us about your idea"}</span>
              <textarea id="message" name="message" rows="5" required={!ndaFirst} placeholder="For example, we track orders in three spreadsheets and want our team to see them in one place." />
            </label>



            <input type="checkbox" name="botcheck" className="form__trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />

            <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send project details'}
            </button>

            {(status === 'error' || status === 'unconfigured') && (
              <p className="form__error" role="alert">
                {status === 'unconfigured' ? 'The form is not set up yet. ' : 'Something went wrong. '}
                Please email us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            )}
          </form> : (
            <div className="form contact__fallback">
              <p className="eyebrow">Project inquiry</p>
              <h2>Send us a quick email</h2>
              <p>A sentence about the problem is enough. If you need a confidentiality agreement first, just ask. An email draft will open in your mail app.</p>
              <a className="btn btn-primary btn-lg" href={`mailto:${site.email}?subject=Project%20inquiry`}>Email the team</a>
              <p className="contact__email">{site.email}</p>
            </div>
          )}

          {/* Meeting Booking */}
          <aside className="meeting">
            <div className="meeting__card">
              <h2>Prefer to talk first?</h2>
              <p>{site.bookingLink ? 'Book a call with the team. No preparation needed.' : 'Request a call by email and include your timezone and a few times that work for you.'}</p>

              {site.bookingLink && <ul className="meeting__options">
                <li>
                  <strong>Consultation (30 min)</strong>
                  <span>Tell us about your idea and get honest feedback.</span>
                </li>
                <li>
                  <strong>Planning session (60 min)</strong>
                  <span>Go through scope, technology and timeline together.</span>
                </li>
              </ul>}

              <a href={site.bookingLink || `mailto:${site.email}?subject=Meeting%20request`} target={site.bookingLink ? '_blank' : undefined} rel={site.bookingLink ? 'noopener noreferrer' : undefined} className="btn btn-accent btn-lg meeting__btn">
                {site.bookingLink ? 'Book a meeting' : 'Request a meeting by email'}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>

              {site.bookingLink && <p className="meeting__note">Times shown in your own timezone.</p>}

              {site.bookingLink && <div className="meeting__trust">
                <div className="trust-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                  <span>4h response SLA</span>
                </div>
                <div className="trust-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>NDA ready</span>
                </div>
                <div className="trust-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <span>Timezone aligned</span>
                </div>
              </div>}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
