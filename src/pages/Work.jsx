import { Link, useParams } from 'react-router-dom'
import ProjectCTA from '../components/ProjectCTA'
import WorkCard, { WorkArtwork } from '../components/WorkCard'
import { capabilities, projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import NotFound from './NotFound'
import '../styles/work.css'

const entries = [...projects, ...capabilities]

export function WorkIndex() {
  usePageTitle('Work & examples')

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-intro work-index__intro">
        <div className="container work-index__lead">
          <div className="work-index__copy">
            <p className="eyebrow">Work & examples</p>
            <h1>See ideas take shape.</h1>
            <p>Explore the site we built for Blade and examples of the workflows we can build around your business.</p>
          </div>
          <WorkCard item={projects[0]} heading="h2" />
        </div>
      </section>
      <section className="section work-index__examples" aria-labelledby="work-examples">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Illustrative examples</p>
            <h2 id="work-examples">Start with a workflow.</h2>
            <p>Each example walks through a problem, how someone would use the software, and what we’d ask before designing it.</p>
          </div>
          <div className="work-grid">{capabilities.map(item => <WorkCard item={item} key={item.slug} />)}</div>
        </div>
      </section>
      <ProjectCTA />
    </main>
  )
}

export function WorkDetail() {
  const { slug } = useParams()
  const item = entries.find(entry => entry.slug === slug)
  return item ? <WorkStory item={item} /> : <NotFound />
}

function WorkStory({ item }) {
  usePageTitle(item.title)
  const example = !item.kind

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-intro work-detail__intro" aria-labelledby="work-detail-title">
        <div className="container">
          <Link to="/work" className="text-link work-detail__back">All work & examples</Link>
          <div className="work-detail__lead">
            <div>
              <p className="eyebrow">{example ? 'Illustrative example' : 'Studio project'}</p>
              <h1 id="work-detail-title">{item.title}</h1>
              <p>{item.problem}</p>
            </div>
            <WorkArtwork slug={item.slug} />
          </div>
        </div>
      </section>

      <div className="section container work-detail__content">
        <div className="work-detail__story">
          {example ? (
            <section aria-labelledby="work-scenario">
              <h2 id="work-scenario">How it could work</h2>
              <p>{item.scenario}</p>
            </section>
          ) : (
            <section aria-labelledby="work-scenario">
              <h2 id="work-scenario">What we built</h2>
              <p>{item.result}</p>
              <ol>{item.workflow.map(step => <li key={step}>{step}</li>)}</ol>
              <p>{item.benefit}</p>
            </section>
          )}
          <section aria-labelledby="work-tools">
            <h2 id="work-tools">{example ? 'What could go into it' : 'How we built it'}</h2>
            <dl>{item.tools.map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}</dl>
            {item.decision && <p>{item.decision}</p>}
            {item.source && <a className="text-link" href={item.source}>View the source on GitHub</a>}
          </section>
        </div>
        <aside className="work-detail__inquiry" aria-labelledby="work-inquiry">
          <h2 id="work-inquiry">{example ? 'Where we’d start' : 'Building something similar?'}</h2>
          <p>{example ? item.question : 'Share what your site needs to help visitors understand or do.'}</p>
          <Link className="btn btn-primary" to={`/contact?example=${item.slug}`}>Discuss a similar project</Link>
        </aside>
      </div>
    </main>
  )
}
