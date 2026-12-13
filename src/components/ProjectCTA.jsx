import { Link } from 'react-router-dom'
import { BladeMark } from './Brand'

export default function ProjectCTA() {
  return (
    <section className="container project-cta" aria-labelledby="project-cta-title">
      <div>
        <h2 id="project-cta-title">What would you make work better?</h2>
        <p>Tell us what your team does today and where it gets stuck.</p>
        <Link to="/contact" className="btn btn-primary">Discuss a project</Link>
      </div>
      <BladeMark className="project-cta__mark" />
    </section>
  )
}
