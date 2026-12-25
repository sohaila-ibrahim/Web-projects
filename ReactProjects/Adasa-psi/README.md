# ADASA | عدسة

[Live Demo](https://adasa-photography-one.vercel.app/)

An Arabic-language photography blog built with React. Readers can explore photography articles, search and filter the blog, and open individual articles.

## Features

- Home, Blog, About, and article detail pages
- Article search by title and filtering by category
- Grid and list views for blog posts
- Responsive navigation with a mobile menu
- Arabic typography using the Tajawal font
- A custom not-found page

## Tech stack

- React
- React Router
- Tailwind CSS
- Vite
- ESLint

## Run locally

Install Node.js and npm, then open a terminal in this project directory.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/blog` | Blog |
| `/blog/:slug` | Article details |
| `/about` | About |

## Deployment

The project includes a `vercel.json` rewrite for client-side routes. When importing this repository into Vercel, set the root directory to `ReactProjects/Adasa-psi` and use the Vite preset. The build command is `npm run build` and the output directory is `dist`.