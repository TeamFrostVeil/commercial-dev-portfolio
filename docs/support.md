# Support & FAQ

This guide covers getting the portfolio template running, customizing content and styling, troubleshooting deployments, and what is included under template support.

## Getting Started

1. **Install Node.js 24** (check with `node -v`).
2. **Install dependencies:**
   ```bash
   npm ci
   ```
3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).
4. **Run the verification suite before deploying:**
   ```bash
   npm run lint
   npm run type-check
   npm test
   npm run build
   ```
   To run the browser E2E and accessibility tests locally, install Playwright Chromium once (`npx playwright install chromium`) and run `npm run test:e2e`.

## Customizing Your Portfolio

Most edits live in three files:

- **`data/user.ts`** — Your name, headline, bio, work history, projects (including optional `caseStudy` details), testimonials, email, and social links.
- **`src/site.config.ts`** — Site name, production `url`, HTML language tag (`site.lang`), logo, resume file path, navigation links, section switches, Testimonials toggle, UI copy strings, contact form endpoint, SEO defaults, and optional analytics.
- **`src/app/_styles/theme.css`** — Light (`:root`) and dark (`.dark`) color tokens, font stack, and border radii.

### Turning Sections On or Off

- **Route-backed sections** (`about`, `experience`, `projects`, `articles`, `contact`, `styleGuide`): set any flag to `false` in `siteConfig.sections`. Switching a section off hides its nav link, removes it from `/sitemap.xml`, and returns HTTP 404 for its route.
- **Style Guide (`/StyleGuide`):** enabled by default so you can preview your theme token changes. Set `sections.styleGuide: false` before going live.
- **Testimonials:** set `testimonials.enabled: false` in `src/site.config.ts` or set `testimonials: []` in `data/user.ts` to omit the section completely.

### Language & UI Copy (i18n Readiness)

- Set `siteConfig.site.lang` to any valid BCP 47 language tag (for example, `"en"`, `"es"`, or `"fr-CA"`). Blank or malformed values fall back safely to `"en"`.
- Translate button labels, form labels, validation errors, status pages, and section headings in `siteConfig.copy`.

### Contact Form & Analytics

- **Contact form:** Create a free [Web3Forms](https://web3forms.com/) access key and add `NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY` to `.env.local` (and your host's environment variables). Never commit keys to `src/site.config.ts`. Full details: [docs/contact-form.md](./contact-form.md).
- **Analytics:** Off by default (`provider: ""`). Supports Plausible, Umami, and GA4. Full setup and Content-Security-Policy notes: [docs/analytics.md](./analytics.md).

## Deployment Troubleshooting

### Vercel

1. Set `NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY` under **Project Settings → Environment Variables** and redeploy.
2. Update `siteConfig.site.url` to your live `https://` domain so canonical links, Open Graph cards, and `/sitemap.xml` point to your site instead of `https://example.com`.
3. Ensure Node.js `24.x` is selected in Project Settings if your account defaults to an older version.

### Netlify

1. The repository includes `netlify.toml` configured for Next.js.
2. Add `NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY` under **Site configuration → Environment variables**, then trigger a new deploy so the public key is baked into the client bundle.
3. If a deploy fails with a lockfile or Node version error, verify `NODE_VERSION` is `24` and run `npm ci && npm run build` locally first.

## Upgrading

- Review [CHANGELOG.md](../CHANGELOG.md) before pulling a newer release to see what changed.
- Keeping your personal content in `data/user.ts`, settings in `src/site.config.ts`, and palette in `src/app/_styles/theme.css` minimizes merge conflicts when updating template files.
- After upgrading, run `npm ci && npm run lint && npm run type-check && npm test && npm run build` to confirm everything passes.

## Frequently Asked Questions

**Why does the contact form say it isn't set up yet?**
`NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY` is missing or empty at build time. Add it to `.env.local` (locally) or your hosting provider's environment variables, then rebuild/redeploy.

**How do I hide the Style Guide page before launching?**
Set `sections.styleGuide: false` in `src/site.config.ts`. `/StyleGuide` will return HTTP 404 and drop out of `/sitemap.xml`.

**Can I remove Testimonials or add only 1–2 quotes?**
Yes. Leave `testimonials: []` (or set `testimonials.enabled: false`) to hide the section completely. With 1, 2, 3, or 4 quotes, the grid automatically adjusts columns so there are no awkward orphan cards on tablet or desktop screens.

**How do I replace the resume PDF and logo?**
Replace `public/Resume.pdf` (or update `siteConfig.resume.path`) and replace `public/logo_basic.png` (or point `siteConfig.site.logo.image` to your own image import).

**Can I use this template for more than one site or redistribute it?**
Each purchase covers a single personal or single-client portfolio website under a commercial no-resale license. See [LICENSE](../LICENSE) for full terms.

## Support Scope

**Included with your purchase:**
- Clarifying documentation and setup steps in this repository
- Fixing reproducible defects in the unmodified template code
- Guidance on configuring `site.config.ts`, `data/user.ts`, `theme.css`, Web3Forms, or built-in analytics providers

**Not included:**
- Custom feature development, bespoke redesigns, or third-party CMS/backend integrations
- Debugging custom code added outside the template's configuration files
- Hosting account administration or DNS configuration

When reporting an issue, please include your template version (from `package.json`), Node.js version (`node -v`), the exact command or URL that failed, and any console or build error output.
