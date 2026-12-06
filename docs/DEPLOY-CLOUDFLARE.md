# Deploying to Cloudflare Pages (free)

The site is built as static files (`dist/public`) plus one Pages Function,
`functions/api/contact.ts`, which sends contact-form messages through Resend.

## Cloudflare Pages settings

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build:static` |
| Build output directory | `dist/public` |
| Production branch | `main` |
| Environment variable | `NODE_VERSION` = `20` (optional; `.node-version` also sets it) |
| Secret | `RESEND_API_KEY` = your Resend API key (Settings → Variables and Secrets → Add → type *Secret*) |

Optional variables: `CONTACT_TO_EMAIL` (default `ajkusharma@gmail.com`),
`CONTACT_FROM_EMAIL` (default `onboarding@resend.dev`), `ALLOWED_ORIGINS`.

`onboarding@resend.dev` can only deliver to the email address of your Resend
account, so create the Resend account with the same address as `CONTACT_TO_EMAIL`.
To send to any address, verify your own domain in Resend and set `CONTACT_FROM_EMAIL`.

## Local checks

```bash
npm ci
npm run check            # type-check (includes functions/)
npm run test:functions   # contact function unit tests
npm run build:static     # produces dist/public (with 404.html, _headers)
npx wrangler pages dev dist/public   # run the site + function locally on :8788
```

## Notes

- Unknown URLs return a real HTTP 404 because `404.html` is emitted at build time.
- Security headers and asset caching live in `client/public/_headers`.
- The Replit/Express server (`server/`) is still used by `npm run dev` and the
  existing browser tests; it is not deployed to Cloudflare.
- Spam control: the function checks origin, validates input and caps body size.
  Add a Cloudflare rate-limiting rule for `/api/contact` (Security → WAF) for more protection.
