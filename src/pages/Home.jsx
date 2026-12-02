import { Link, useParams } from 'react-router-dom'
import CaseStudyDrawer from '../components/CaseStudyDrawer'
import { projects } from '../data/projects'
import { assetUrl } from '../utils/assetUrl'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import '../styles/home.css'

export default function Home() {
  const { slug } = useParams()
  usePageTitle(projects.find(project => project.slug === slug)?.title)
  return (
    <main id="main">
      <section className="section container compact-intro"><div className="buyer-intro">
        <p className="eyebrow">Custom software for businesses</p>
        <h1>We’re Blade. We build software for businesses.</h1>
        <p>We’re four experienced software engineers. If your staff keep entering the same order in three places, or your customers need a simpler way to book and pay, we can design and build a tool around that job.</p>
        <div className="buyer-actions">
          <Link className="btn btn-primary" to="/contact">Discuss a project</Link>
          <Link className="btn btn-outline" to="/#examples">See examples</Link>
        </div>
      </div></section>
      <section id="examples" className="section container">
        <h2>See how we approach projects</h2>
        <div className="example-grid">{projects.slice(0,3).map(project => (
          <article key={project.slug}>
            <p className="eyebrow">{project.kind}</p>
            <h3>{project.title}</h3><p>{project.problem}</p>
            <ol>{project.workflow.map(step => <li key={step}>{step}</li>)}</ol>
            <Link id={project.slug} className="link-arrow" to={'/work/'+project.slug}
              state={{exampleCard: project.slug}}>
              Explore example <span className="action-icon" aria-hidden="true">→</span>
            </Link>
          </article>
        ))}</div>
      </section>
      <section className="section section--tint" aria-labelledby="team-heading">
        <div className="container">
          <h2 id="team-heading">Meet the people who’ll build it with you.</h2>

          <ul className="buyer-team">{team.map(member => <li key={member.name}><span className="member-avatar" aria-hidden="true">{member.photo ? <img src={assetUrl(member.photo)} alt="" /> : member.initials}</span><strong>{member.name}</strong><span>{member.line}</span></li>)}</ul>
          <Link className="link-arrow" to="/team">Meet the engineers <span className="action-icon" aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="section container">
        <h2>What happens after you contact us?</h2>
        <div className="engagement-grid">
          <div><h3>Tell us about the task</h3><p>Share what takes time today and any deadline you have. You can ask for a confidentiality agreement first.</p></div>
          <div><h3>Review a written proposal</h3><p>We talk through what you need and agree on the scope, timeline, and price before building.</p></div>
          <div><h3>Try the software each week</h3><p>See working features and give feedback directly to the engineers building them.</p></div>
          <div><h3>Take ownership</h3><p>Once paid for, the code and project materials belong to you. We walk you through access and operating guides, with 30 days of handover support and optional ongoing help.</p></div>
        </div>
        <Link className="link-arrow" to="/process">Explore the process →</Link>
      </section>
      <section className="cta"><div className="container">
        <h2>Tell us what’s slowing you down.</h2>
        <p>Tell us what you’re trying to improve and how your team handles it today.</p>
        <div className="buyer-actions"><Link className="btn btn-primary" to="/contact">Discuss a project</Link></div>
      </div></section>
      {slug && <CaseStudyDrawer slug={slug} />}
    </main>
  )
}
