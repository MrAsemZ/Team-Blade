import { useState } from 'react'

// Shot: project screenshot, or a grey placeholder box if the image is missing
export default function Shot({ src, alt }) {
  const [failed, setFailed] = useState(false)

  if (failed) return <div className="shot shot--empty">Screenshot</div>
  return <img className="shot" src={src} alt={alt} onError={() => setFailed(true)} />
}