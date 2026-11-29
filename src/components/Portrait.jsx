import { usePreferences } from '../preferences'
import { useState } from 'react'

// Portrait: shows the person's photo, or their first letter if the image is missing
export default function Portrait({ name, src }) {
  const { t } = usePreferences()
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className="portrait portrait--empty">{name[0]}</div>
  }
  return (
    <img
      className="portrait"
      src={src}
      alt={t("Portrait of") + " " + t(name)}
      onError={() => setFailed(true)} // image missing or broken: switch to the letter fallback
    />
  )
}