# Vezeon Pvt LTD Website

Company website for **Vezeon Pvt LTD** — a technology company specializing in websites and applications.

## Local preview

Links are root-relative with clean URLs (`/privacy-policy`), matching Cloudflare Pages, so preview with:

```bash
npx wrangler pages dev . --port 8788 --compatibility-date=2026-08-18
```

## Deploy

```bash
npm run deploy
```

Live at https://vezeon.live (Cloudflare Pages project `vezeon`).

## Structure

- `index.html` — home page. The header and footer sit between `<!--HEADER-->` / `<!--FOOTER-->` markers and are duplicated in the legal pages and `404.html`; keep them in sync when editing.
- `privacy-policy.html`, `terms-and-conditions.html`, `refund-policy.html`, `service-policy.html` — legal pages.
- `sitemap.xml`, `robots.txt` — update the sitemap when adding pages.

## Contact

- **Phone:** +92 321 1091234
- **Email:** info@vezeon.live
- **Address:** Flat 401, A1 Building, Sheranwala Heights, Lahore
