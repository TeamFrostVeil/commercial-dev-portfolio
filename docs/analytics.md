# Analytics

Analytics is **off by default**. While it is off, the site adds no analytics `<script>` tags to the page and makes no third-party requests.

The settings live in the `analytics` block of `src/site.config.ts`:

```ts
analytics: {
    provider: "",
    id: "",
},
```

## Turning it on

Set `provider` to one of the supported values and `id` to the matching ID, then rebuild and redeploy.

| `provider` | `id` | Default script | Extra attribute on the script |
|---|---|---|---|
| `"plausible"` | Your site's domain, for example `example.com` (no `https://`, no path) | `https://plausible.io/js/script.js` | `data-domain` |
| `"umami"` | Your Umami website ID (a UUID) | `https://cloud.umami.is/script.js` | `data-website-id` |
| `"ga4"` | Your GA4 measurement ID, for example `G-ABC1234XYZ` | `https://www.googletagmanager.com/gtag/js?id=...` plus a small inline init script | none |
| `""` | ignored | none (analytics off) | none |

Examples:

```ts
analytics: { provider: "plausible", id: "example.com" },
analytics: { provider: "umami", id: "94db1cb1-74f4-4a40-ad6c-962362670409" },
analytics: { provider: "ga4", id: "G-ABC1234XYZ" },
```

### Self-hosted Plausible or Umami

Add `scriptUrl` with the full `https://` address of your own script:

```ts
analytics: {
    provider: "plausible",
    id: "example.com",
    scriptUrl: "https://stats.example.com/js/script.js",
},
```

`scriptUrl` is ignored for GA4.

## Safety checks

The values are checked when the page is built. If anything is invalid, analytics stays off: no script is added and no error is thrown.

- **Provider:** must be `""`, `"plausible"`, `"umami"` or `"ga4"`.
- **GA4 ID:** `G-` followed by 6 to 20 letters or digits.
- **Plausible domain:** a hostname such as `example.com` or `www.example.com`. Protocols, slashes, spaces and quotes are rejected.
- **Umami ID:** a UUID, or letters, digits and hyphens only.
- **`scriptUrl`:** must start with `https://` and be a valid URL with a host. `http:`, `javascript:`, `data:`, relative URLs, URLs with a username or password, and URLs with quotes, spaces or angle brackets are rejected.

These checks stop a mistyped or unsafe value from loading an unexpected script.

## Content Security Policy (CSP)

The template does not set a `Content-Security-Policy` header today (`next.config.js` and `src/proxy.ts` add none), so nothing blocks the analytics scripts.

If you add a CSP, allow the analytics hosts or the scripts will be blocked silently. Add the host to `script-src` (where the script loads from) and to `connect-src` (where the script sends page views). Keep `'self'` and any other sources you already allow.

| Provider | `script-src` | `connect-src` |
|---|---|---|
| Plausible (cloud) | `https://plausible.io` | `https://plausible.io` |
| Plausible (self-hosted) | your `scriptUrl` host | your Plausible host |
| Umami (cloud) | `https://cloud.umami.is` | `https://api-gateway.umami.dev` (and your Umami host if it differs) |
| Umami (self-hosted) | your `scriptUrl` host | your Umami host |
| GA4 | `https://www.googletagmanager.com` and `'unsafe-inline'` (or a nonce) for the inline init script | `https://*.google-analytics.com` `https://*.analytics.google.com` `https://www.googletagmanager.com` |

GA4 note: the inline init script is blocked by a CSP that has no `'unsafe-inline'` or nonce in `script-src`. If you use a nonce-based CSP, you would need to pass the nonce to the script, which the template does not do today. Plausible and Umami load from an external file and do not need `'unsafe-inline'`.

Example for Plausible cloud:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; connect-src 'self' https://plausible.io
```

Next.js itself adds inline scripts for hydration, so most Next.js CSPs already include `'unsafe-inline'` or a nonce in `script-src`. Check your provider's current docs for host names, since they can change.

## Privacy

Plausible and Umami are cookieless by default. GA4 sets cookies, so if you use GA4 you may need a cookie notice depending on where your visitors are.
