import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import ProjectCTA from '../components/ProjectCTA'
import WorkCard from '../components/WorkCard'
import { capabilities } from '../data/projects'
import { team } from '../data/team'
import { usePageTitle } from '../hooks/usePageTitle'
import { assetUrl } from '../utils/assetUrl'
import '../styles/home.css'
import '../styles/work.css'

const servicePaths = [
  { id: 'systems', icon: 'grid', title: 'Business systems', description: 'Replace manual steps with tools for bookings, orders, customers, inventory, and the work in between.' },
  { id: 'websites', icon: 'layout', title: 'Websites & stores', description: 'Make it easier for people to find you, understand what you offer, and book, buy, or get in touch.' },
  { id: 'engineering', icon: 'shield', title: 'Engineering support', description: 'Integrate payments, protect customer data, and test the workflows you rely on.' },
]

const featured = ['crm', 'online-stores', 'saas'].map(slug => capabilities.find(item => item.slug === slug))

export default function Home() {
  usePageTitle()

  return (
    <main id="main" tabIndex={-1}>
      <section className="home-stage" aria-labelledby="home-title">
        <div className="container home-hero">
          <div className="home-hero__copy">
            <p className="eyebrow home-hero__eyebrow">Independent software studio</p>
            <h1 id="home-title">Built for the{' '}<span>hard parts.</span></h1>
            <p className="home-hero__summary">We design and build the software your business relies on, from internal tools and customer websites to payments and integrations.</p>
            <div className="home-hero__actions">
              <Link to="/contact" className="btn btn-primary">Discuss a project</Link>
              <Link to="/services" className="btn btn-secondary">Explore services</Link>
            </div>
          </div>
          <div className="home-hero__art">
            <img src={assetUrl('studio/blade-cut-sky-1448.webp')}
              srcSet={`${assetUrl('studio/blade-cut-sky-720.webp')} 720w, ${assetUrl('studio/blade-cut-sky-1448.webp')} 1448w`}
              sizes="(max-width: 860px) 88vw, 47vw" width="1448" height="1086" fetchPriority="high" alt="" />
          </div>
        </div>

        <aside className="container home-commitments" aria-label="Working with Blade">
          <p className="eyebrow">Working with Blade</p>
          <ul>
            <li>Direct access to four engineers</li>
            <li>Weekly working demos</li>
            <li>30 days of handover support</li>
          </ul>
        </aside>
      </section>

      <section className="container section" aria-labelledby="home-services">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2 id="home-services">What can we build for you?</h2>
        </div>
        <div className="home-services">
          {servicePaths.map(({ id, icon, title, description }) => (
            <article className="home-services__card" key={id}>
              <Link to={`/services#${id}`} aria-labelledby={`home-service-${id}`}>
                <Icon name={icon} className="home-services__icon" width="25" height="25" />
                <h3 id={`home-service-${id}`}>{title}</h3>
                <p>{description}</p>
                <span className="home-services__action">View services</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section home-work" id="examples" tabIndex={-1} aria-labelledby="home-work-title">
        <div className="container">
          <div className="section-heading home-work__heading">
            <div>
              <p className="eyebrow">Work & examples</p>
              <h2 id="home-work-title">See what’s possible.</h2>
            </div>
            <Link to="/work" className="btn btn-secondary">View all work</Link>
          </div>
          <div className="work-grid">{featured.map(item => <WorkCard item={item} key={item.slug} />)}</div>
        </div>
      </section>

      <section className="section container home-studio" aria-labelledby="home-studio-title">
        <div className="home-studio__intro">
          <p className="eyebrow">The team</p>
          <h2 id="home-studio-title">Work directly with the people building it.</h2>
          <p>Four engineers cover how your systems fit together, how payments move, who can access your data, and how your software holds up when it’s put to work.</p>
          <Link to="/team" className="btn btn-secondary">Meet the engineers</Link>
        </div>
        <ul className="home-studio__team">
          {team.map(member => (
            <li key={member.name}>
              <span className="home-studio__initials" aria-hidden="true">{member.initials}</span>
              <div><strong>{member.name}</strong><span>{member.role}</span></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container home-process" aria-labelledby="home-process-title">
        <div className="section-heading">
          <p className="eyebrow">How we work</p>
          <h2 id="home-process-title">Know what happens next.</h2>
        </div>
        <ol>
          <li><h3>Agree on the plan</h3><p>We write down the scope, timeline, and price so you can decide before we build.</p></li>
          <li><h3>Try it as we build</h3><p>Test working features each week and give feedback to the engineers.</p></li>
          <li><h3>Take ownership</h3><p>Get the code, access, and operating guides, plus 30 days of handover support.</p></li>
        </ol>
        <Link to="/process" className="text-link">See the full process</Link>
      </section>

      <ProjectCTA />
    </main>
  )
}
