# SH Tech Studio

Independent Next.js project for SH Tech Studio in Marrakech.

## Local development

Run `npm ci` and `npm run dev`. Open http://localhost:3000. Run `npm run build` to check the production build.

The quote form prepares an email or WhatsApp message on the visitor’s device. The visitor reviews and sends it in their chosen app. The site does not store form submissions.

English is the default, with French and Arabic routes. Package inclusions and provisional add-on prices are in `lib/site.ts`.

## Before publishing

Confirm the studio name and public domain, finalize the logo, review the privacy and terms drafts, and approve package inclusions and add-on prices. Set `SITE_URL` to the public HTTPS origin, then rebuild to enable canonical URLs, language alternates and sitemap entries. The default local build asks search engines not to index it.

## GitHub Pages

The deployment workflow sets `PAGES_BUILD=1`, `SITE_BASE_PATH` to the repository path, and `SITE_URL` to the Pages origin. The static build goes to `out/`. GitHub Pages serves the localized pages directly, and the quote calculator passes its selection to the contact form in the URL.