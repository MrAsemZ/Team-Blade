import { Link } from 'react-router-dom'

export function WorkArtwork({ slug }) {
  return (
    <div className={`work-art work-art--${slug}`} aria-hidden="true">
      <div className="work-art__canvas">
        <span className="work-art__toolbar"><i /><i /><i /></span>
        <span className="work-art__side"><i /><i /><i /><i /></span>
        <span className="work-art__area"><i /><i /><i /><i /><i /><i /></span>
      </div>
    </div>
  )
}

export default function WorkCard({ item, heading: Heading = 'h3' }) {
  return (
    <article className="work-card">
      <Link className="work-card__link" to={`/work/${item.slug}`}
        aria-labelledby={`work-${item.slug}`} aria-describedby={`work-type-${item.slug}`}>
        <WorkArtwork slug={item.slug} />
        <div className="work-card__copy">
          <p className="eyebrow" id={`work-type-${item.slug}`}>{item.kind || 'Illustrative example'}</p>
          <Heading id={`work-${item.slug}`}>{item.title}</Heading>
          <p>{item.problem}</p>
          <span className="work-card__action">{item.kind ? 'Read the case study' : 'Explore the example'}</span>
        </div>
      </Link>
    </article>
  )
}
