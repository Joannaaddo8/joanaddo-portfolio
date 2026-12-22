# Joanna Addo · Portfolio

Static portfolio site (React + Vite), deployed on Netlify. No backend, no login.

Pages: Home (`/`), Projects (`/projects`), About me (`/about`).

## Run locally

```bash
npm install
npm run dev
```

## Update content

- Resume: replace `public/Joanna_Addo_Resume.pdf` (keep the file name).
- Demo video: replace `public/media/teamwork-global-demo.mp4`, then update the length in the button text in `src/pages/Projects.jsx`.
- Project images: `public/images/`.
- Links (GitHub, LinkedIn): `src/data/links.js`.

`public/_redirects` makes direct links like `/about` work on Netlify.
