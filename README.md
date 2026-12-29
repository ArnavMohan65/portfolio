# Arnav Mohan: portfolio

A single-page, dark-themed developer portfolio built with React, TypeScript, Vite and Tailwind CSS.

## Run it locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173. `npm run build` type-checks the code and writes the production site to `dist/`, and `npm run preview` serves that build.

## Edit it

| To change | Edit |
| :--- | :--- |
| Text, jobs, projects, skills, links | `src/data.ts` |
| Layout | `src/App.tsx` |
| Colors and font | `tailwind.config.js` |
| Résumé | `public/Arnav_Mohan_Resume.pdf` |
| Page title and description | `index.html` |

To add links to a project, set its `links` field in `src/data.ts`. Leave it out if the repository is private.

`vercel.json` redirects the old multi-page URLs, such as `/projects` and `/resume`, to their new places.
