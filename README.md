# Blade website

React and Vite site for the Blade team. It uses hash routes so GitHub Pages can open every page without server-side rewrites.

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

## GitHub Pages

Push this project to a GitHub repository on `main` or `master`. In **Settings → Pages**, choose **GitHub Actions** as the build source. The deployment workflow builds `dist` and sets Vite's base path from the repository name. It also handles a `<username>.github.io` repository at the root path.

The team email and booking link are in `src/data/site.js`. The email is currently `test@test.com`, and the booking button opens an email draft until a real booking URL is set.

The contact form needs a Web3Forms access key. For local development, put `VITE_WEB3FORMS_KEY=...` in `.env.local`. For Pages, create a repository **Actions variable** named `VITE_WEB3FORMS_KEY`. This value is included in public client-side JavaScript, as required by a browser-only form. Without a key, the form shows an email fallback instead of claiming to send a message.

Before launch, replace the test email, add a verified booking link and form key, and review the team and case-study content for accuracy.
