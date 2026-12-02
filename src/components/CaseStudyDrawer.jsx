import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { capabilities, projects } from '../data/projects'

export default function CaseStudyDrawer({ slug }) {
  const service = capabilities.find(item => item.slug === slug)
  const project = projects.find(item => item.slug === slug)
  const dialog = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const close = () => location.state?.exampleCard ? navigate(-1) : navigate('/#examples', { replace: true })
  useLayoutEffect(() => {
    const panel = dialog.current
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    panel.showModal()
    return () => {
      panel.close()
      document.documentElement.style.overflow = overflow
    }
  }, [])
  return (
    <dialog className="case-drawer" ref={dialog} aria-labelledby="drawer-title"
      onCancel={event => { event.preventDefault(); close() }}>
      <header><h2 id="drawer-title">{service?.title || project?.title || 'Page not found'}</h2>
        <button className="btn btn-outline" onClick={close}>Close details</button></header>
      {service ? <div className="drawer-story">
        <p>{service.problem}</p>
        <section className="service-scenario"><h3>How someone would use it</h3><p>{service.scenario}</p></section>
        <details className="engineering-notes"><summary><span><strong>Technical options</strong><small>See what can go into this build</small></span></summary>
          <dl className="engineering-body">{service.tools.map(([term, description]) => <div key={term}><dt><strong>{term}</strong></dt><dd>{description}</dd></div>)}</dl>
        </details>
        <h3>Where we’d start</h3><p>{service.question}</p>
        <Link className="btn btn-primary" to="/contact">Discuss this project</Link>
      </div> : project ? <div className="drawer-story">
        <p className="eyebrow">{project.kind}</p>
        <h3>The problem</h3><p>{project.problem}</p>
        <h3>What we built</h3><p>{project.result}</p>
        <ol>{project.workflow.map(step => <li key={step}>{step}</li>)}</ol>
        <h3>What visitors can do</h3><p>{project.benefit}</p>
        <details className="engineering-notes">
          <summary><span><strong>How we built it</strong><small>Tools we used and why each one matters</small></span></summary>
          <div className="engineering-body">
            <dl>{project.tools.map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}</dl>
            <h4>Why each project has its own link</h4><p>{project.decision}</p>
            <a className="link-arrow" href={project.source}>View the source on GitHub ↗</a>
          </div>
        </details>
        <Link to="/contact" className="btn btn-primary">Discuss a similar project</Link>
      </div> : <Link to="/#examples" replace>Back to examples</Link>}
    </dialog>
  )
}
