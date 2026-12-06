# Deploying to Cloudflare (Workers with static assets, free plan)

The site is built to static files in `dist/public` and served by Cloudflare.
`worker/index.ts` runs only for `/api/*` and handles the contact form
(`worker/contact.ts`, sends through Resend). Everything is configured in `wrangler.jsonc`.

## Workers Builds settings (Settings → Build in the Cloudflare dashboard)

| Setting | Value |
|---|---|
| Git repository | `ajkusharma/Profile-Portfolio`, production branch `main` |
| Build command | `npm run build:static` |
| Deploy command | `npx wrangler deploy` |
| Root directory | *(leave empty)* |
| Worker name | `profile-portfolio` (must match `name` in `wrangler.jsonc`) |

Secret: Settings → Variables and Secrets → add `RESEND_API_KEY` (type *Secret*).
Optional variables: `CONTACT_TO_EMAIL` (default `ajkusharma@gmail.com`),
`CONTACT_FROM_EMAIL` (default `onboarding@resend.dev`), `ALLOWED_ORIGINS` (comma-separated).

`onboarding@resend.dev` can only deliver to the email address of your Resend
account. To send to any address, verify your own domain in Resend and set `CONTACT_FROM_EMAIL`.

Custom domains: Settings → Domains & Routes → Add → Custom domain, for both
`www.ajkusharma.com` and `ajkusharma.com`. Redirect the bare domain to `www`
with a Redirect Rule (Rules → Redirect Rules).

## Local checks

```bash
npm ci
npm run check            # type-check (includes worker/)
npm run test:functions   # contact handler unit tests
npm run build:static     # produces dist/public (with 404.html, _headers)
npx wrangler dev         # run the site + API locally on :8787
```

## Notes

- Unknown URLs return a real HTTP 404 (`not_found_handling: "404-page"` + generated `404.html`).
- `/articles/<slug>` is served without a trailing slash, matching the canonical URLs.
- Security headers and caching live in `client/public/_headers`.
- `server/` (Express) is only used by `npm run dev` and the existing browser tests.
- Add a Cloudflare rate-limiting rule for `/api/contact` (Security → WAF) for more spam protection.
