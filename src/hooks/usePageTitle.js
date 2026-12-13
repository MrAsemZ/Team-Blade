import { useEffect } from 'react'

// usePageTitle: sets the browser tab title for the current page
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Blade` : 'Blade | Independent Software Studio'
  }, [title])
}
