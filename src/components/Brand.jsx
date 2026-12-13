import { Link } from 'react-router-dom'
import { site } from '../data/site'

export function BladeMark({ className }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="currentColor">
      <path d="M2 3h24L2 24zM30 8v21H6z" />
    </svg>
  )
}

export default function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label={`${site.name} home`}>
      <BladeMark />
      <span>{site.name}<span className="brand__dot" aria-hidden="true">.</span></span>
    </Link>
  )
}
