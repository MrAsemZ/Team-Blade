import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'
import { team } from '../data/team'

export default function CaseStudyDrawer({ slug }) {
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
      <header><h2 id="drawer-title">{project?.title || 'Example not found'}</h2>
        <button className="btn btn-outline" onClick={close}>Close case study</button></header>
      {project ? <div className="drawer-story">
        <p className="eyebrow">{project.kind}</p>
        <h3>The problem</h3><p>{project.problem}</p>
        <h3>How it could work</h3><p>{project.result}</p>
        <ol>{project.workflow.map(step => <li key={step}>{step}</li>)}</ol>
        <h3>What this could help with</h3><p>{project.benefit}</p>
        <h3>Who you can talk to</h3><ul>{project.team.map(name => <li key={name}>{name} · {team.find(person => person.name === name)?.role}</li>)}</ul>
        <details><summary>Technical details</summary><p>{project.decision}</p><p>{project.tech.join(' · ')}</p></details>
        <Link to="/contact" className="btn btn-primary">Discuss a similar project</Link>
      </div> : <Link to="/#examples" replace>Back to examples</Link>}
    </dialog>
  )
}
