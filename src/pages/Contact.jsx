import { usePreferences } from '../preferences'
import { useState } from 'react'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/contact.css'

const projectTypes = ['Web application', 'Payments or fintech', 'Security review', 'Testing and QA', 'AI feature', 'Not sure yet']
const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+', 'Not sure yet']
const timelines = ['As soon as possible', '1–3 months', '3–6 months', 'Flexible']

export default function Contact() {
<<<<<<< HEAD
  const { t } = usePreferences()
   usePageTitle('Contact')  
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
=======
  usePageTitle('Contact')
  const [status, setStatus] = useState('idle')
>>>>>>> d98b4f5 (test)

  async function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    if (data.botcheck) return setStatus('sent')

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
<<<<<<< HEAD
          <p className="eyebrow">{t("Message sent")}</p>
          <h1>{t("Thank you. We will be in touch soon.")}</h1>
          <p>{t("We read every inquiry personally and reply within two business days.")}</p>
=======
          <p className="eyebrow">Message sent</p>
          <h1>Thank you. We will be in touch soon.</h1>
          <p>We read every inquiry personally and reply within four business hours.</p>
          <a href="/" className="btn btn-primary mt-6">Back to home</a>
>>>>>>> d98b4f5 (test)
        </div>
      </main>
    )
  }

  return (
    <main className="section">
      <div className="container">
<<<<<<< HEAD
        <p className="eyebrow">{t("Contact")}</p>
        <h1>{t("Let us talk about your project.")}</h1>
        <p className="contact__lead">{t("Send us the details, or book a call if you prefer to talk it through.")} </p>

        <div className="contact__grid">
          <form onSubmit={handleSubmit} className="form">
            <h2>{t("Send us your project idea")}</h2>

            <label>{t("Your name")} <input name="name" required />
            </label>
            <label>{t("Email")} <input name="email" type="email" required />
            </label>
            <label>{t("Company")} <input name="company" />
            </label>
            <label>{t("What do you need?")} <select name="project_type" defaultValue="">
                <option value="" disabled>{t("Choose one")}</option>
                {projectTypes.map((item) => <option key={item} value={item}>{t(item)}</option>)}
              </select>
            </label>
            <div className="form__row">
              <label>{t("Budget")} <select name="budget" defaultValue="">
                  <option value="" disabled>{t("Choose one")}</option>
                  {budgets.map((b) => <option key={b} value={b}>{t(b)}</option>)}
                </select>
              </label>
              <label>{t("Timeline")} <select name="timeline" defaultValue="">
                  <option value="" disabled>{t("Choose one")}</option>
                  {timelines.map((item) => <option key={item} value={item}>{t(item)}</option>)}
                </select>
              </label>
            </div>
            <label>{t("Tell us about your idea")} <textarea name="message" rows="5" required />
=======
        <div className="section__header">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Let us talk about your project.</h1>
            <p className="contact__lead">
              Send us the details, or book a call if you prefer to talk it through.
            </p>
          </div>
        </div>

        <div className="contact__grid">
          {/* Form */}
          <form onSubmit={handleSubmit} className="form" noValidate>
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
                <select id="project_type" name="project_type" required>
                  <option value="" disabled>Choose one</option>
                  {projectTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>

            <div className="form__row">
              <label htmlFor="budget">
                <span>Budget range</span>
                <select id="budget" name="budget">
                  <option value="" disabled>Choose one</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
              <label htmlFor="timeline">
                <span>Timeline</span>
                <select id="timeline" name="timeline">
                  <option value="" disabled>Choose one</option>
                  {timelines.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>

            <label htmlFor="message">
              <span>Tell us about your idea</span>
              <textarea id="message" name="message" rows="5" required placeholder="What problem are you solving? What have you tried? Any constraints?" />
>>>>>>> d98b4f5 (test)
            </label>

            <label className="form__check">
<<<<<<< HEAD
              <input type="checkbox" name="nda_first" />{t("I would like to sign an NDA before sharing details")} </label>
=======
              <input type="checkbox" name="nda_first" id="nda_first" />
              <span>I would like to sign an NDA before sharing details</span>
            </label>
>>>>>>> d98b4f5 (test)

            <input type="checkbox" name="botcheck" hidden autoComplete="off" />

<<<<<<< HEAD
            <button className="btn btn-primary" disabled={status === 'sending'}>
              {t(status === 'sending' ? 'Sending...' : 'Send project details')}
=======
            <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send project details'}
>>>>>>> d98b4f5 (test)
            </button>

            {status === 'error' && (
<<<<<<< HEAD
              <p className="form__error">{t("Something went wrong. Please email us directly at")} {site.email}.
=======
              <p className="form__error">
                Something went wrong. Please email us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
>>>>>>> d98b4f5 (test)
              </p>
            )}
          </form>

          {/* Meeting Booking */}
          <aside className="meeting">
<<<<<<< HEAD
            <h2>{t("Prefer to talk first?")}</h2>
            <p>{t("Book a call with the team. No preparation needed.")}</p>
            <ul>
              <li><strong>{t("Consultation (30 min)")}</strong> {t("Tell us about your idea and get honest feedback.")}</li>
              <li><strong>{t("Planning session (60 min)")}</strong> {t("Go through scope, technology and timeline together.")}</li>
            </ul>
            <a href={site.bookingLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">{t("Book a meeting")} </a>
            <p className="meeting__note">{t("Times shown in your own timezone.")}</p>
=======
            <div className="meeting__card">
              <h2>Prefer to talk first?</h2>
              <p>Book a call with the team. No preparation needed.</p>

              <ul className="meeting__options">
                <li>
                  <strong>Consultation (30 min)</strong>
                  <span>Tell us about your idea and get honest feedback.</span>
                </li>
                <li>
                  <strong>Planning session (60 min)</strong>
                  <span>Go through scope, technology and timeline together.</span>
                </li>
              </ul>

              <a href={site.bookingLink} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lg meeting__btn">
                Book a meeting
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>

              <p className="meeting__note">Times shown in your own timezone.</p>

              {/* Trust badges */}
              <div className="meeting__trust">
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
              </div>
            </div>
>>>>>>> d98b4f5 (test)
          </aside>
        </div>
      </div>
    </main>
  )
}
