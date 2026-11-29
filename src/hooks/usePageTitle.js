import { usePreferences } from '../preferences'
import { useEffect } from 'react'

// usePageTitle: sets the browser tab title for the current page
export function usePageTitle(title) {
  const { language, t } = usePreferences()
  const translated = title && t(title)
  useEffect(() => {
    document.title = translated ? `${translated} | Blade` : language === 'ar' ? 'Blade | برمجيات مخصّصة لشركتك' : 'Blade | Custom software for your business'
  }, [translated, language])
}