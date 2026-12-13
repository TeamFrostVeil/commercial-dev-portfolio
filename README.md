# Professional Developer Portfolio

A personal portfolio website template built with Next.js. It shows a headline, About, Experience, Projects, Articles and Contact pages, with light and dark themes.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Formik and Yup (contact form)
- Jest and Testing Library (tests)

## Requirements

- Node.js 24 (see the `engines` field in `package.json`; an `.nvmrc` is included, so `nvm use` picks it up)
- npm

## Setup

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Builds the site for production. |
| `npm run start` | Serves the production build (run `npm run build` first). |
| `npm test` | Runs the unit tests. |
| `npm run test:coverage` | Runs the unit tests with coverage and checks the coverage thresholds in `jest.config.js`. |
| `npm run type-check` | Checks TypeScript types. |
| `npm run lint` | Runs ESLint. |

## Environment variables

The contact form sends messages through a form service that needs an access key. Set it in `.env.local` in the project root (this file is git-ignored):

```bash
NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY=<your access key>
```

Do not commit a real key. Because the name starts with `NEXT_PUBLIC_`, the value is built into the site, so rebuild after you change it.

See [docs/contact-form.md](docs/contact-form.md) for the contact form provider, the key, and how the form behaves.

The committed `.env.development` and `.env.production` files also define this variable. `.env.local` overrides them on your machine.

## Site settings

Site-wide settings live in `src/site.config.ts`. The person's content (profile, bio, jobs, projects and contact details) stays in `data/user.ts`.

| Setting | What it controls |
|---|---|
| `site.name` | The site name. |
| `site.url` | The site URL. A placeholder for now. |
| `site.logo` | The logo image and its alt text. |
| `resume` | The resume file path and the name used when it is downloaded. |
| `navigation` | The nav links: label, path and the section each link belongs to. |
| `sections` | On/off switches for `about`, `experience`, `projects`, `articles` and `contact`. A section set to `false` hides its nav item and its home-page links, and its route shows the not-found page. |
| `copy` | UI text and button labels, such as "Download Resume" and the availability messages. |
| `contactForm.endpoint` | The URL the contact form posts to. The access key is read from the environment variable above, not from this file. |
| `seo` | Title, description and share image. Placeholders for now. |
| `analytics` | Analytics provider and ID. Placeholders for now. |

Never put keys or other secrets in `src/site.config.ts`.

## Content customization

- `data/user.ts`: name, headline, about text, skills, jobs, projects, contact email and social links.
- `public/`: images used by the content, the logo (`logo_basic.png`) and the resume (`Resume.pdf`). Replace a file with one of the same name, or change the import in `data/user.ts` or the path in `src/site.config.ts`.

## Theme customization

- Colours are defined as tokens in `tailwind.config.js` under `theme.extend.colors`: `primary`, `secondary`, `background`, `text` and `border`. Each has a default and variants such as `light` and `dark`.
- Dark mode uses the `class` strategy. Visitors switch themes with the toggle in the navigation, and the choice follows the system setting by default.

## Deploy

On [Vercel](https://vercel.com/):

1. Import the repository into Vercel.
2. Keep the default Next.js build settings (`npm run build`).
3. Add `NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY` under the project's environment variables.
4. Deploy.

Other hosts work with the defaults: run `npm run build`, then `npm run start`, with Node.js 24 and the environment variable set before the build.

## Project structure

```
data/user.ts            Person's content
public/                 Images and Resume.pdf
src/site.config.ts      Site-wide settings
src/app/
  layout.tsx            Root layout: theme, header and footer
  page.tsx              Home page
  not-found.tsx         Not-found (404) page
  error.tsx             Error page
  (public)/             AboutMe, Experience, Projects, Articles and Contact routes
  _components/          Shared UI: header, navigation, footer, containers
  _features/            Page sections
  _models/              TypeScript types
  _utilities/           Helpers
  _styles/              Global styles
```

## Credit and Collaboration(s)

### Hover Underline Animation

[30 Seconds of code](https://www.30secondsofcode.org/css/s/hover-underline-animation)
