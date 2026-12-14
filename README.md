# Parham Abdolmohammadi: Portfolio

My personal portfolio site, live at **[www.parhamabdo.com](https://www.parhamabdo.com)**.

It shows my projects, certificates, skills and contact details. A private
"employer mode", opened with a secret link, also shows content that regular
visitors don't see.

## Features

- **Home page**: hero with an interactive particle portrait, skills, sliding
  rows of projects and certificates, about and contact sections.
- **Projects page**: project cards with screenshots, a "Live" badge and a
  details pop-up. The pop-up shows how each project works, my contributions,
  the tech stack, a demo video where there is one, and links to the live
  site or GitHub.
- **Certifications page**: the diploma and AWS certification are featured,
  and the other certificates are grouped by area, each opening its PDF.
- **Employer mode**: a secret link unlocks hidden projects and sections (see
  below). Hidden content is never sent to regular visitors, so it doesn't
  show up in the page source either.
- Responsive from phones to desktops, with a dark theme throughout.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Proxy)
- React 19 and TypeScript
- Tailwind CSS 4 and Radix Themes / Radix Icons
- Three.js for the particle portrait
- Hosted on Vercel

## Getting started

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands:

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run build` | Production build                     |
| `npm start`     | Runs the production build            |
| `npm run lint`  | Checks the code with ESLint          |

### Environment variables

Create a `.env.local` file in the project folder (it's ignored by git):

```bash
# The secret word for employer mode
PRIVATE_ACCESS_KEY="choose-a-secret-word"
```

On Vercel, add the same variable under **Settings → Environment Variables**,
then redeploy.

## Employer mode

Add `?=<your secret word>` to any page address, for example
`https://www.parhamabdo.com/?=your-secret-word`.

- The page reloads without the secret word in the address bar, and hidden
  content appears on every page.
- It's remembered in that browser for 30 days, through a cookie that only
  the server can read and that stores a hash of the word, not the word itself.
- `?=off` turns it off again. A wrong word does nothing.

To hide something:

- **A project or certificate**: add `isSensitive: true` to it in
  `app/Components/projectsData.ts` or `app/Components/certificationsData.ts`.
- **Any other part of a page**: wrap it in `<Sensitive>…</Sensitive>`
  (from `app/Components/Sensitive.tsx`).

Note that files in `public/` can still be opened by anyone who knows their
exact address.

## Editing the content

Most content lives in plain data files, so updating the site rarely means
touching the layout code.

| To change…                   | Edit                                                                       |
| ---------------------------- | -------------------------------------------------------------------------- |
| Projects and their order     | `app/Components/projectsData.ts` (order: the `displayOrder` list at the end) |
| Project pictures and videos  | `public/projects/` (16:9 images) and `public/demo/`                        |
| Certificates                 | `app/Components/certificationsData.ts` and PDFs in `public/certificates/`  |
| Skills and star ratings      | `app/Components/skillsData.ts`                                             |
| Work experience              | the `jobs` list in `app/Components/Experience.tsx`                         |
| Email, GitHub, LinkedIn      | `app/Components/contactData.ts`                                            |
| Hero text and credentials    | `app/Components/Hero.tsx`                                                  |

A "Download Résumé" button appears in the hero by itself once a
`public/resume.pdf` file exists.

## Project structure

```
app/
  page.tsx               Home page
  Projects/page.tsx      All projects
  Certifications/page.tsx  All certificates
  layout.tsx             Shared layout, fonts, theme and navbar
  globals.css            Colors and global styles
  Components/            Sections, cards and the data files listed above
lib/
  privateAccess.ts       Secret word and cookie checks for employer mode
proxy.ts                 Handles the ?=<secret word> link
public/                  Images, certificate PDFs and the demo video
```

## Deployment

The site is deployed on Vercel from the `main` branch. Every push to `main`
publishes a new version within a minute or two.
