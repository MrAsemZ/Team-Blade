import { usePreferences } from '../preferences'
import { useState } from 'react'

// Shot: project screenshot, or a grey placeholder box if the image is missing
export default function Shot({ src, alt }) {
  const { t } = usePreferences()
  const [failed, setFailed] = useState(false)

  if (failed) return <div className="shot shot--empty">{t("Screenshot")}</div>
  return <img className="shot" src={src} alt={t(alt)} onError={() => setFailed(true)} />
}