// Public assets need Vite's base path when served from a GitHub Pages project site.
export function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
