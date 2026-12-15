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

Project inquiries use alzaghal.asem@gmail.com. Add the optional settings below to `.env.local` for development or to **Settings → Secrets and variables → Actions → Variables** for GitHub Pages.

| Variable | Enables |
| --- | --- |
| `VITE_WEB3FORMS_CONTACT_KEY` | Automatic delivery through a Web3Forms access key issued for alzaghal.asem@gmail.com |
| `VITE_BOOKING_URL` | A link to the team's booking page |

Vite includes these values in the public build. Until a key for this inbox is configured, visitors can open their completed brief as an email draft. Before launch, verify delivery end to end and confirm the public contact details.
