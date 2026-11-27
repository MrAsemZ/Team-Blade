import { useState } from 'react'
import { site } from '../data/site'
import '../styles/contact.css'
import { usePageTitle } from '../hooks/usePageTitle'

const projectTypes = ['Web application', 'Payments or fintech', 'Security review', 'Testing and QA', 'AI feature', 'Not sure yet']
const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+', 'Not sure yet']
const timelines = ['As soon as possible', '1–3 months', '3–6 months', 'Flexible']

// Contact: project inquiry form (sent to email via Web3Forms) + meeting booking
export default function Contact() {
   usePageTitle('Contact')  
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  // WEB3FORMS-POST: sends the form fields to Web3Forms, which forwards them to the team's email
  async function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    if (data.botcheck) return setStatus('sent') // hidden spam trap: only bots fill it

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
      setStatus(result.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <main className="section">
        <div className="container contact__thanks">
          <p className="eyebrow">Message sent</p>
          <h1>Thank you. We will be in touch soon.</h1>
          <p>We read every inquiry personally and reply within two business days.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h1>Let us talk about your project.</h1>
        <p className="contact__lead">
          Send us the details, or book a call if you prefer to talk it through.
        </p>

        <div className="contact__grid">
          <form onSubmit={handleSubmit} className="form">
            <h2>Send us your project idea</h2>

            <label>Your name
              <input name="name" required />
            </label>
            <label>Email
              <input name="email" type="email" required />
            </label>
            <label>Company
              <input name="company" />
            </label>
            <label>What do you need?
              <select name="project_type" defaultValue="">
                <option value="" disabled>Choose one</option>
                {projectTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <div className="form__row">
              <label>Budget
                <select name="budget" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
              <label>Timeline
                <select name="timeline" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {timelines.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>
            <label>Tell us about your idea
              <textarea name="message" rows="5" required />
            </label>
            <label className="form__check">
              <input type="checkbox" name="nda_first" />
              I would like to sign an NDA before sharing details
            </label>

            <input type="checkbox" name="botcheck" className="form__trap" tabIndex="-1" autoComplete="off" />

            <button className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send project details'}
            </button>
            {status === 'error' && (
              <p className="form__error">
                Something went wrong. Please email us directly at {site.email}.
              </p>
            )}
          </form>

          <aside className="meeting">
            <h2>Prefer to talk first?</h2>
            <p>Book a call with the team. No preparation needed.</p>
            <ul>
              <li><strong>Consultation (30 min)</strong> Tell us about your idea and get honest feedback.</li>
              <li><strong>Planning session (60 min)</strong> Go through scope, technology and timeline together.</li>
            </ul>
            <a href={site.bookingLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Book a meeting
            </a>
            <p className="meeting__note">Times shown in your own timezone.</p>
          </aside>
        </div>
      </div>
    </main>
  )
}