# AYSHA: personal website of a Dubai real estate agent

Marketing website for **AYSHA**, built with **Next.js 16** and the headless CMS **Strapi 5**. Every heading, image, label, link and property on the site is managed in Strapi.

```
aysha/
├── frontend/          Next.js 16 (App Router, React 19, TypeScript, Tailwind CSS 4, GSAP)
├── cms/               Strapi 5 (content model, seed script, sample media)
├── README.md          this file
├── STRAPI_SETUP.md    step-by-step: Strapi Cloud, API tokens, content import, webhooks, deployment
└── IMAGE_CREDITS.md   source, photographer and licence for every photo
```

## Quick start (local)

Requirements: **Node.js 22 or 24**, npm.

```bash
# 1. CMS
cd cms
cp .env.example .env            # replace each "tobemodified" (openssl rand -base64 32)
npm install
npm run seed                    # sample content + photos into the Media Library
npm run develop                 # http://localhost:1337/admin: create your admin user

# 2. Website (second terminal)
cd frontend
cp .env.example .env.local      # STRAPI_URL=http://localhost:1337, NEXT_PUBLIC_SITE_URL=http://localhost:3000
npm install
npm run dev                     # http://localhost:3000
```

The website reads the content shown above with no token, because the CMS grants the Public role read-only access on start-up.

To test the **contact form** locally, create one more token in the local admin:

- **Settings → API Tokens → Custom**, with only **Contact-submission → create**;
- put it in `frontend/.env.local` as `STRAPI_CONTACT_API_TOKEN`.

See [STRAPI_SETUP.md § 5](STRAPI_SETUP.md#5-create-the-api-tokens-for-the-website).

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero with animated wordmark, introduction, featured properties showcase with sticky counter, services |
| `/about` | Statement hero with draggable image marquee, background, mission & vision, approach, values, call to action |
| `/properties` | All published properties, with a status filter (Sold, For Sale, Rented…) when there is more than one status. The old `/projects` URLs redirect here |
| `/properties/[slug]` | Property page: status, location, type and handover date, hero image, overview, key details, features, gallery, flexible CMS sections, similar properties, previous/next |
| `/contact` | Home page with the contact panel open. The panel also opens from every "Contact" link without leaving the page. |
| `/sitemap.xml`, `/robots.txt` | Generated from the published projects |

There are no Impact, Privacy Policy or Terms pages, and no links to them.

## Scripts

| Location | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run dev` / `build` / `start` | Develop, build, serve |
| `frontend` | `npm run typecheck` · `lint` · `format` · `check` | TypeScript, ESLint, Prettier (+ Tailwind class sorting), all checks |
| `cms` | `npm run develop` / `build` / `start` | Strapi |
| `cms` | `npm run seed` · `seed:force` | Load sample content (`--force` recreates the properties) |

## How it fits together

**Data access** (`frontend/src/lib/strapi/`)

- `client.ts` is the only code that talks to Strapi. It is server-only (`import "server-only"`). It:
  - adds the bearer token;
  - serialises Strapi query parameters;
  - turns relative media URLs into absolute ones;
  - applies a 30-second timeout (enough for a sleeping Strapi Cloud project to wake);
  - raises typed errors.
- `queries.ts` lists exactly which relations each request populates, because Strapi 5 populates nothing by default.
- `types.ts` mirrors the content model, using Strapi 5's flattened response format.
- `api.ts` has one cached function per content type (`"use cache"` + `cacheLife` + `cacheTag`):
  - Results are cached for an hour.
  - A missing or unpublished entry renders an empty, neutral state instead of an error.
  - If Strapi is unreachable, the failure is cached for only a minute, so the site recovers automatically. Builds still succeed while the CMS is offline.

**On-demand revalidation**

- `POST /api/revalidate` receives Strapi webhooks.
- It verifies `x-webhook-secret` with a constant-time comparison.
- It then refreshes only the cache tags affected by the change. Publishing a project refreshes the project list and that project's page.

**Contact form**, `POST /api/contact`:

1. Rejects cross-origin posts and oversized bodies.
2. Rate-limits by hashed IP: 5 submissions per 10 minutes per server instance.
3. Silently discards spam: a filled hidden honeypot field, or a submission sent less than 3 seconds after the form opened.
4. Validates with the same rules as the browser. The role must be one of the CMS-defined roles.
5. Stores the submission in Strapi with a token that can **only create** contact submissions.

Contact submissions have no public read permission. The CMS enforces this on every start-up.

**Secrets**

- API tokens are read only in server code.
- The only `NEXT_PUBLIC_` variable is the public site URL.
- `.env`, `.env.local` and the local database are git-ignored. Only `.env.example` files are committed.

**Design system** (`frontend/src/app/globals.css`)

- Colour palette, fluid type scale (display, h1–h6, body, small, caption), spacing, radii, shadows, easing curves, durations and z-index layers, all as Tailwind theme tokens.
- Light and dark section themes switch through `data-theme`.
- Typeface: JetBrains Mono (OFL), self-hosted via `next/font`.
- Breakpoints: sm 640, md 768, lg 1024, xl 1280. Layouts are mobile-first.

**Motion** (GSAP + ScrollTrigger + SplitText, Lenis smooth scroll)

- First-visit loader and page-transition wipe.
- Masked line reveals for headings, and column-curtain reveals for images.
- Header that hides on scroll, the sticky project counter, the draggable marquee and footer parallax.
- Animated contact panel and mobile menu.
- Only `transform` and `opacity` are animated.
- With `prefers-reduced-motion`, the loader, smooth scrolling and every animation are switched off and content appears immediately.

**Accessibility**

- Semantic landmarks and a skip link.
- Visible focus styles.
- The contact panel is a real modal: focus trap, Escape to close, inert background, focus returned on close.
- Labelled form fields with inline validation.
- Alt text comes from the Strapi Media Library.

## Verified before handover

- `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build` pass in `frontend/`. The build also succeeds with the CMS offline. `npm run build` passes in `cms/`.
- Every route was checked in Chrome and WebKit at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px wide, with no horizontal overflow and no console errors:
  - `/`, `/about`, `/properties`, `/properties/<slug>`, `/contact`;
  - unknown slugs → 404;
  - `sitemap.xml` and `robots.txt`.
- Mobile menu, contact panel (open, submit, success, Escape, URL handling), first-visit loader and reduced-motion mode were tested in the browser.
- Contact API:
  - valid submission stored in Strapi;
  - honeypot and too-fast submissions discarded;
  - validation and role allow-list enforced;
  - cross-origin posts rejected;
  - rate limit enforced;
  - public read of submissions returns 404.
- Webhook: a wrong secret gets `401`. A newly published property appeared on the listing page and at its own URL without a rebuild. Once deleted, it disappeared again.

## Before going live

- Replace the sample photography and properties with Aysha's real listings, and add her own portrait (for example as the About page's background image). The sample properties, prices and results are fictional, and the photos are illustrative stock images. See [IMAGE_CREDITS.md](IMAGE_CREDITS.md).
- Replace the sample contact details (`hello@aysha.example`, the placeholder `+971 4 000 0000` phone number, generic social links) in **Contact Settings**.
- Follow [STRAPI_SETUP.md](STRAPI_SETUP.md) to deploy the CMS and the website.
