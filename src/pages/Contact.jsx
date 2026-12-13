import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { models } from '../data/models'
import { capabilities, projects } from '../data/projects'
import { services } from '../data/services'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import { serviceSlug } from '../utils/serviceSlug'
import '../styles/contact.css'

const budgetOptions = ['Under $5,000', '$5,000–$15,000', '$15,000–$50,000', '$50,000+', 'Still deciding']
const timelineOptions = ['As soon as possible', 'In 1–3 months', 'In 3–6 months', 'Flexible']
const contactEmail = site.email?.trim()
const hasEmail = Boolean(contactEmail && contactEmail.toLowerCase() !== 'test@test.com')
const hasDelivery = Boolean(site.web3formsKey || hasEmail)
const primaryAction = site.web3formsKey ? 'Send inquiry' : hasEmail ? 'Open email draft' : 'Download brief'
const allServices = services.flatMap(({ category, items }) => [category, ...items.map(({ title }) => title)])
const examples = [...capabilities, ...projects]

const briefLabels = {
  project_type: 'Service',
  example: 'Work reference',
  engagement: 'Engagement',
  budget: 'Budget',
  timeline: 'Timeline',
  name: 'Name',
  email: 'Email',
  company: 'Company',
}

function formatBrief(data) {
  const fields = Object.entries(briefLabels)
    .filter(([key]) => data[key])
    .map(([key, label]) => `${label}: ${data[key]}`)

  if (data.nda_first) fields.push('I would like an NDA before sharing details.')
  if (data.message) fields.push(`\nProject overview\n${data.message}`)
  return ['Blade project brief', '', ...fields].join('\n')
}

function downloadBrief(brief) {
  const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }))
  const download = document.createElement('a')
  download.href = url
  download.download = 'blade-project-brief.txt'
  download.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function OptionalSelect({ name, label, options, defaultValue = '' }) {
  return (
    <label className="contact-field">
      <span>{label} <span className="contact-field__optional">(optional)</span></span>
      <span className="contact-field__select">
        <select name={name} defaultValue={defaultValue}>
          <option value="">Select an option</option>
          {options.map(option => <option key={option}>{option}</option>)}
        </select>
      </span>
    </label>
  )
}

function ContactIntake({ service, engagement, example }) {
  const [ndaFirst, setNdaFirst] = useState(false)
  const [status, setStatus] = useState('idle')
  const confirmation = useRef(null)
  const sending = status === 'sending'

  useEffect(() => {
    if (status === 'sent') confirmation.current?.focus()
  }, [status])

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const action = event.nativeEvent.submitter?.value || 'primary'
    const data = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]))
    if (data.botcheck) return

    const overview = form.elements.namedItem('message')
    if (!data.message && !ndaFirst) {
      overview.setCustomValidity('Add a short project overview or request an NDA first.')
      overview.reportValidity()
      return
    }

    if (action === 'copy') {
      try {
        await navigator.clipboard.writeText(formatBrief(data))
        setStatus('copied')
      } catch {
        setStatus('copy-error')
      }
      return
    }

    if (action === 'download' || !hasDelivery) {
      downloadBrief(formatBrief(data))
      setStatus('downloaded')
      return
    }

    if (action === 'email' || !site.web3formsKey) {
      const topic = data.project_type || data.example
      const subject = encodeURIComponent(topic ? `Project inquiry: ${topic}` : 'Project inquiry')
      const body = encodeURIComponent(formatBrief(data).replaceAll('\n', '\r\n'))
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
      setStatus('email')
      return
    }

    const name = form.elements.namedItem('name')
    if (!data.name) {
      name.setCustomValidity('Enter your name.')
      name.reportValidity()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          nda_first: ndaFirst ? 'Yes' : 'No',
          access_key: site.web3formsKey,
          subject: `New project inquiry from ${data.name.replace(/[\r\n]/g, ' ')}`,
          from_name: 'Blade website',
        }),
      })
      const result = await response.json()
      setStatus(response.ok && result.success ? 'sent' : 'send-error')
    } catch {
      setStatus('send-error')
    }
  }

  if (status === 'sent') {
    return (
      <section className="contact-panel contact-confirmation" aria-labelledby="brief-sent">
        <p className="eyebrow">Inquiry sent</p>
        <h2 id="brief-sent" ref={confirmation} tabIndex={-1}>Thanks for sharing your project.</h2>
        <p>The team will review your brief and reply to the email address you provided.</p>
        <Link to="/process" className="btn btn-secondary">See how we work</Link>
      </section>
    )
  }

  const error = {
    'send-error': 'We couldn’t send your inquiry. Try again or download your brief.',
    'copy-error': 'Clipboard access is unavailable. Download your brief to save it.',
  }[status]
  const notice = {
    sending: 'Sending your inquiry…',
    copied: 'Project brief copied.',
    downloaded: 'Your download has started.',
    email: 'Your mail app can open the draft for you to review and send.',
  }[status]

  return (
    <section className="contact-panel" aria-labelledby="project-brief-title">
      <header className="contact-panel__heading">
        <h2 id="project-brief-title">Your project brief</h2>
        <p id="brief-instructions">
          {site.web3formsKey
            ? 'Include an email address where we can reach you. A short overview is enough.'
            : hasEmail
              ? 'Prepare your brief, then open it as an email draft.'
              : 'Online delivery is unavailable. You can prepare, copy or download your brief.'}
        </p>
      </header>

      <form className="contact-form" aria-labelledby="project-brief-title" aria-describedby="brief-instructions" onSubmit={handleSubmit}>
        {example && (
          <div className="contact-form__reference">
            <span>Work reference</span>
            <strong>{example.title}</strong>
            <input type="hidden" name="example" value={example.title} />
          </div>
        )}
        <label className="contact-field">
          <span>What can we help with? <span className="contact-field__optional">(optional)</span></span>
          <span className="contact-field__select">
            <select name="project_type" defaultValue={service}>
              <option value="">Select a service</option>
              {services.map(({ id, category, items }) => (
                <optgroup key={id} label={category}>
                  <option>{category}</option>
                  {items.map(({ title }) => <option key={title}>{title}</option>)}
                </optgroup>
              ))}
              <option>AI feature</option>
              <option>Still deciding</option>
            </select>
          </span>
        </label>

        <div className="contact-form__project">
          <label className="contact-field">
            <span>Project overview {ndaFirst && <span className="contact-field__optional">(optional)</span>}</span>
            <textarea
              name="message"
              rows={4}
              maxLength={5000}
              required={!ndaFirst}
              placeholder={example?.question || 'For example, we track orders in spreadsheets and want our team to see them in one place.'}
              onInput={event => event.target.setCustomValidity('')}
            />
          </label>

          <label className="contact-form__check">
            <input
              type="checkbox"
              name="nda_first"
              checked={ndaFirst}
              onChange={event => {
                event.target.form.elements.namedItem('message').setCustomValidity('')
                setNdaFirst(event.target.checked)
              }}
            />
            <span>I’d like an NDA before sharing details</span>
          </label>
        </div>

        <div className="contact-form__row">
          <label className="contact-field">
            <span>Your name {!site.web3formsKey && <span className="contact-field__optional">(optional)</span>}</span>
            <input name="name" autoComplete="name" required={Boolean(site.web3formsKey)} maxLength={120} onInput={event => event.target.setCustomValidity('')} />
          </label>
          <label className="contact-field">
            <span>Email {!site.web3formsKey && <span className="contact-field__optional">(optional)</span>}</span>
            <input type="email" name="email" autoComplete="email" required={Boolean(site.web3formsKey)} maxLength={254} />
          </label>
        </div>

        <details className="contact-form__details" open={engagement ? true : undefined}>
          <summary>Additional project details</summary>
          <div className="contact-form__more contact-form__row">
            <label className="contact-field">
              <span>Company <span className="contact-field__optional">(optional)</span></span>
              <input name="company" autoComplete="organization" maxLength={160} />
            </label>
            <OptionalSelect name="engagement" label="Engagement" options={models.map(({ name }) => name)} defaultValue={engagement} />
            <OptionalSelect name="budget" label="Budget range" options={budgetOptions} />
            <OptionalSelect name="timeline" label="Timeline" options={timelineOptions} />
          </div>
        </details>

        <input type="checkbox" name="botcheck" className="contact-form__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="contact-form__feedback" role="status">{notice}</div>
        {error && <p className="contact-form__error" role="alert">{error}</p>}

        <div className="contact-form__actions">
          <button type="submit" value="primary" className="btn btn-primary" disabled={sending} formNoValidate={!hasDelivery}>
            {sending ? 'Sending…' : primaryAction}
          </button>
          {!site.web3formsKey && (
            <button type="submit" value="copy" className="btn btn-secondary" formNoValidate>Copy brief</button>
          )}
          {hasDelivery && (
            <button type="submit" value="download" className="btn btn-secondary" formNoValidate disabled={sending}>Download brief</button>
          )}
          {hasEmail && status === 'send-error' && (
            <button type="submit" value="email" className="btn btn-secondary" formNoValidate>Open email draft</button>
          )}
        </div>
      </form>
    </section>
  )
}

export default function Contact() {
  usePageTitle('Contact')
  const [search] = useSearchParams()
  const service = allServices.find(title => serviceSlug(title) === search.get('service'))
    || services.find(({ id }) => id === search.get('service'))?.category || ''
  const engagement = models.find(({ name }) => serviceSlug(name) === search.get('engagement'))?.name || ''
  const example = examples.find(({ slug }) => slug === search.get('example'))

  return (
    <main id="main" className="contact-page">
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__inner">
            <p className="eyebrow">Contact</p>
            <h1>Start a project.</h1>
            <p>Tell us what needs to change, who it affects and what you’d like to achieve. A rough outline is enough.</p>
          </div>
        </div>
      </section>

      <div className="container contact__grid">
        <ContactIntake key={`${service}/${engagement}/${example?.slug ?? ''}`} service={service} engagement={engagement} example={example} />

        <aside className="contact__sidebar" aria-label="Planning your project">
          <div className="contact-next">
            <p className="eyebrow">Working with Blade</p>
            <h2>What happens next</h2>
            <ol>
              <li><strong>Share the problem</strong><span>Tell us how things work today and where you get stuck.</span></li>
              <li><strong>Talk through the details</strong><span>We’ll discuss your goals, constraints and who will use what we build.</span></li>
              <li><strong>Review a proposal</strong><span>If the project is a fit, we’ll outline the work, timing and cost.</span></li>
            </ol>
            <Link to="/process" className="contact-next__link">Explore our process</Link>
          </div>

          {(site.bookingLink || hasEmail) && (
            <div className="contact-panel contact-call">
              <h2>Prefer a conversation?</h2>
              <p>{site.bookingLink ? 'Choose a time to talk through your idea with the team.' : 'Share your time zone and a few times that work for you.'}</p>
              <a href={site.bookingLink || `mailto:${contactEmail}?subject=Project%20call%20request`} className="btn btn-secondary">
                {site.bookingLink ? 'Book a call' : 'Request a call'}
              </a>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}
