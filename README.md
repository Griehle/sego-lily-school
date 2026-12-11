# Sego Lily Children's Garden

Rebuild of https://www.segolilymoab.com in Payload CMS 3 + Next.js, styled with shadcn/ui tokens (Tailwind v4, Inter) and pages composed with [payload-page-layout](https://github.com/Griehle/payload-page-layout).

## Run

```bash
pnpm install
cp .env.example .env
pnpm seed settings home     # header/footer + page content (downloads images into Media)
pnpm dev                    # http://localhost:3000, admin at /admin
pnpm check:links / /about   # with the dev server running: verifies every link and image
```

Each page lives in `scripts/pages/<name>.ts` and was built on its own branch (`page/<name>`). Contact form submissions are stored in the `contact-submissions` collection (admin only), and each new one is emailed to `CONTACT_TO_EMAIL` via Resend when `RESEND_API_KEY` is set.
