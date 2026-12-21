# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-21

Initial commercial template release.

### Added

- **Single-file configuration and content:** Buyer-editable site settings in `src/site.config.ts` and personal portfolio content in `data/user.ts`, including per-section enable/disable switches.
- **Tokenized light and dark themes:** CSS custom property theme tokens in `src/app/_styles/theme.css` with system-aware light/dark switching and zero hardcoded component colors.
- **SEO, Open Graph, sitemap, and JSON-LD:** Canonical metadata, generated Open Graph and Twitter preview cards (`opengraph-image.tsx`, `twitter-image.tsx`), dynamic `/sitemap.xml`, `/robots.txt`, and structured `Person` / `WebSite` JSON-LD.
- **Contact form with Web3Forms:** Accessible Formik + Yup contact form with environment-based `NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY` configuration and graceful fallback when unconfigured (`docs/contact-form.md`).
- **Opt-in analytics hook:** Default-off analytics integration supporting Plausible, Umami, and GA4 with strict ID/URL validation and CSP guidance (`docs/analytics.md`).
- **Style Guide demo page (`/StyleGuide`):** Visual reference for theme tokens, typography scale, buttons, cards, pills, form states, radii, and spacing, toggleable via `sections.styleGuide`.
- **Project case-study pages (`/Projects/[slug]`):** Static-generated detail pages with per-project metadata, optional long-form problem/approach/highlights/results/screenshots sections, and adjacent project navigation.
- **Testimonials section:** Responsive, balanced 1/2/3-column testimonial cards on the home page with initials monogram fallback and zero-footprint empty/disabled behavior.
- **Lightweight i18n readiness:** Configurable BCP 47 `site.lang` wired to `<html lang>` with safe `"en"` fallback, plus centralized UI copy in `siteConfig.copy`.
- **Automated quality suite:** Jest unit tests with coverage reporting, Playwright end-to-end tests, and `@axe-core/playwright` WCAG 2.0/2.1 A/AA accessibility checks in light and dark modes.
- **One-click deployment and commercial license:** Ready-to-use Vercel and Netlify deploy buttons, `netlify.toml`, buyer support guide (`docs/support.md`), and single-site commercial license (`LICENSE`).
