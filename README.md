# wp-portfolio

Veeramani K's personal portfolio — WordPress & React developer. Built with React + Vite.
Dark/light theme toggle, black-and-red visual identity, scroll-reveal skill bars, and a
projects grid pulling from real work (including the [Task Management App](https://veeramani-kandhasamy.github.io/Task-Management-App/)).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repo ships with `.github/workflows/deploy.yml`, which builds the site and deploys it
to GitHub Pages automatically on every push to `main`.

One-time setup after pushing this repo to GitHub:

1. Go to the repo's **Settings → Pages**.
2. Under "Build and deployment", set **Source** to **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab).
4. The site will be live at `https://<username>.github.io/wp-portfolio/`.

If you rename the repo, update the `base` value in `vite.config.js` to match.

## Structure

```
src/
  components/   Header, Hero, About, Skills, Experience, Projects, Contact, Footer
  styles.css    Design tokens (dark/light theme), layout, animations
public/
  resume.pdf    Downloadable resume (also linked from the hero & contact sections)
  images/       Profile photo
```
