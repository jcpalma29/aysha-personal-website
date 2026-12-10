# Strapi setup: local CMS and Strapi Cloud

This guide takes the AYSHA CMS (`/cms`) from your machine to Strapi Cloud and connects the website (`/frontend`) to it. Everything that needs your own accounts or credentials is in the steps below. Nothing has been created in any account yet.

## Plans and costs: read first

> **💳 Strapi Cloud is a paid service.** Strapi discontinued the Strapi Cloud Free plan in 2026, so a new project needs a paid plan. As of December 2026 the plans are:
>
> | Plan | Price | Notes |
> | --- | --- | --- |
> | **Starter** | $35 / project / month | 100k API requests/month, 50 GB asset storage and bandwidth. **Sleeps when idle.** No backups. |
> | Pro | $90 / project / month | 1M requests, always on, weekly backups, extra environments available. |
> | Business | $450 / project / month | 10M requests, daily backups, 99.9% SLA. |
>
> Check [strapi.io/pricing-cloud](https://strapi.io/pricing-cloud) for current figures.

**Starter is enough for this site.** The website caches every CMS response and only calls Strapi when content changes or the cache expires. That keeps traffic far below 100k requests a month. When a Starter project is asleep, the first request takes a few extra seconds while it wakes. The frontend allows 30 seconds for this and keeps serving cached pages in the meantime.

Steps that need a paid plan or a higher tier are marked **💳**. Everything else works on any plan.

**Strapi Community Edition** (the code in `/cms`) is free and open source. If you would rather avoid the subscription, you can host it on your own Node.js server with PostgreSQL. That route is not covered here.

---

## 1. Run the CMS locally (optional but recommended)

Requirements: **Node.js 22 or 24** (Strapi 5 supports Node 22–26) and npm.

```bash
cd cms
cp .env.example .env          # then replace every "tobemodified" value
                              # (use `openssl rand -base64 32` for each)
npm install
npm run seed                  # loads all sample content and uploads the photos
npm run develop               # http://localhost:1337/admin
```

On first visit, the admin panel asks you to create the first administrator. Use your own name, email and a strong password.

What the seed does:

- creates the five single types (Global Settings, Home Page, About Page, Projects Page, Contact Settings), and 8 sample properties (the **Project** collection), all **published**;
- uploads the 71 files in `cms/data/uploads/` to the Media Library, with alt text.

`npm run seed` leaves existing projects alone. `npm run seed:force` deletes and recreates the sample properties.

**Permissions are set automatically.** Every time Strapi starts, `cms/src/index.ts` does two things:

- gives the **Public** role read-only access (`find`/`findOne`) to the site content;
- removes any public permission on **Contact Submissions**, so submissions can never be read through the public API.

Set `SKIP_PUBLIC_PERMISSIONS_SYNC=true` if you prefer to manage roles by hand.

---

## 2. Push the code to GitHub

Strapi Cloud deploys from a GitHub (or GitLab) repository.

1. Create a **private** repository, e.g. `aysha-website`.
2. From the project root:
   ```bash
   git init
   git add .
   git commit -m "AYSHA website and CMS"
   git branch -M main
   git remote add origin git@github.com:<you>/aysha-website.git
   git push -u origin main
   ```
3. Before pushing, confirm that no secrets are included. `git status` must **not** list `cms/.env`, `frontend/.env.local` or `cms/.tmp/`. The root `.gitignore` already excludes them. Only the `.env.example` files belong in Git.

---

## 3. Create the Strapi Cloud project

1. Sign up or log in at [cloud.strapi.io](https://cloud.strapi.io).
2. **Create project** → choose **GitHub** → authorise the Strapi Cloud app and pick your repository.
3. Fill in the project details:
   - **Display name**: `AYSHA CMS`.
   - **Git branch**: `main`.
   - **Deploy on push**: on.
   - **Region**: the one closest to your visitors (e.g. US East or US West).
4. Open **Show advanced settings**:
   - **Base directory**: `cms`. This matters because the repository also contains the website.
   - **Node version**: **22**.
   - **Environment variables**: none are required. Strapi Cloud generates `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET` and `ENCRYPTION_KEY`, and provisions the database for you. Do **not** copy your local `.env` values here.
5. 💳 Choose a plan (Starter is enough) and enter billing details.
6. **Deploy.** The first build takes a few minutes. When it finishes, open the project URL (`https://<project-name>.strapiapp.com/admin`) and create your Cloud administrator account.

> The Cloud project starts **empty**. Its content model comes from your code, but the database has no entries until step 4.

---

## 4. Import the sample content into Strapi Cloud

You can't run the seed script against Cloud, because it needs direct database access. Instead, copy your seeded local database and media to Cloud with Strapi's **transfer** command.

1. In the **Cloud** admin panel go to **Settings → Transfer Tokens → Create new transfer token**:
   - Name: `Initial import`
   - Duration: `7 days`
   - Type: **Push**

   Copy the token. It is shown only once.
2. Locally, with your seeded database (step 1):
   ```bash
   cd cms
   npm run strapi -- transfer \
     --to https://<project-name>.strapiapp.com/admin \
     --to-token <transfer-token>
   ```
3. Confirm the prompt.

> ⚠️ **A transfer replaces all content and media in the destination.** Run it only on a new, empty project, or one you are happy to overwrite. Admin users and API tokens are not transferred, so your Cloud admin account stays. The local and Cloud content models must match, so deploy the same code first (step 3).

4. In **Settings → Transfer Tokens**, delete the transfer token afterwards.

If you skip this step, you can enter content by hand in the Cloud admin instead. Until a page's content is published, the site shows a neutral "Content is being prepared" notice.

---

## 5. Create the API tokens for the website

In the **Cloud** admin go to **Settings → API Tokens → Create new API Token**. Create two tokens and copy each one when it is shown.

| Token | Settings | Goes into |
| --- | --- | --- |
| **Website – read** | Type **Read-only**, duration **Unlimited** | `STRAPI_API_TOKEN` |
| **Website – contact form** | Type **Custom**, duration **Unlimited**. Permissions: only **Contact-submission → create**. Tick nothing else. | `STRAPI_CONTACT_API_TOKEN` |

- The read token is optional while the Public role can read content, but it is recommended: if you later lock down the Public role, the site keeps working.
- The contact token can **only create** submissions. It cannot read, edit or delete them, and it can't touch any other content. Even if it leaked, nobody could read submissions with it.
- Both tokens are used **only on the server** (route handlers and server components). Never put them in a `NEXT_PUBLIC_*` variable.

Check the permissions under **Settings → Users & Permissions → Roles → Public**:

- **Allowed** (`find`, plus `findOne` for collections): Global, Home-page, About-page, Projects-page, Contact-setting, Project.
- **Nothing ticked**: Contact-submission.

The CMS enforces this on start-up (see step 1).

---

## 6. Deploy the website and connect it to Strapi

The website is a standard Next.js 16 app in `/frontend`, which runs on any Node.js host that supports Next.js. These steps use **Vercel**.

> 💳 Vercel's free Hobby plan is for personal, non-commercial projects. A company website needs the **Pro** plan. Netlify, Render or your own Node server also work.

1. At [vercel.com](https://vercel.com) choose **Add New → Project** and import the same GitHub repository.
2. **Root Directory**: `frontend`. Framework preset: Next.js (detected automatically).
3. **Environment Variables**: add the variables below for Production (and Preview if you use it).

| Variable | Value |
| --- | --- |
| `STRAPI_URL` | `https://<project-name>.strapiapp.com` (no trailing slash) |
| `STRAPI_API_TOKEN` | Website – read token |
| `STRAPI_CONTACT_API_TOKEN` | Website – contact form token |
| `STRAPI_WEBHOOK_SECRET` | A long random string, e.g. `openssl rand -hex 32`. You'll use it again in step 7. |
| `NEXT_PUBLIC_SITE_URL` | The public site address, e.g. `https://www.aysha.com`. Used for canonical URLs, the sitemap and Open Graph. It is the only public variable, and it contains no secret. |
| `CONTACT_IP_SALT` | Optional. Another random string, used to hash visitor IP addresses before they are stored. |
| `STRAPI_MEDIA_URL` | Leave empty. Media on Strapi Cloud comes from `https://<project>.media.strapiapp.com`, which the image optimiser already allows. Set it only if you move media to your own CDN. |

4. **Deploy.** The build fetches all published content and pre-renders every page and project.
5. Add your domain under **Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

---

## 7. Instant updates on publish (webhook)

Pages are cached and refresh every hour on their own. With a webhook, a change appears as soon as an editor clicks **Publish**.

1. In the **Cloud** admin go to **Settings → Webhooks → Create new webhook**:
   - **Name**: `Website revalidation`
   - **URL**: `https://<your-site>/api/revalidate`
   - **Headers**: key `x-webhook-secret`, value = the same `STRAPI_WEBHOOK_SECRET` you set on the website.
   - **Events**:
     - Entry: `create`, `update`, `delete`, `publish`, `unpublish`
     - Media: `create`, `update`, `delete`
2. Save, then click **Trigger** to test. A `200` response with `"ok": true` means it works. A `401` means the secret does not match.

What happens on each event:

- The endpoint checks the secret with a constant-time comparison.
- It then refreshes only the content that changed. Publishing a project refreshes the project list and that project's page.
- Media events refresh everything.
- Contact submissions are ignored.

---

## 8. Day-to-day publishing

- **Draft & Publish** is on for every content type except Contact Submissions. Save drafts freely: visitors only see **published** content.
- **New project**: Content Manager → Project → **Create new entry**.
  - Fill in the title. The slug is generated from it.
  - Add a short description and a cover image (required).
  - Optionally add location, status, type, completion date, specifications, architectural details, gallery images and flexible sections.
  - Click **Publish**. It appears on `/properties` and at `/properties/<slug>` without a code change or redeploy.
  - Use **Display order** to control the order (lowest first). Tick **Featured** to show it on the home page.
- **Related projects**: pick them in the project's *Related projects* field. When none are picked, the page suggests two others.
- **Flexible sections** (dynamic zone): rich text, image + text, image gallery (trio / grid / full width), statistics, call to action and values blocks, in any order.
- **Contact submissions** appear under Content Manager → Contact Submission. They can only be read inside the admin panel.
- **Images**: upload large originals (at least 2400 px wide) and always fill in **Alternative text**: the site uses it as the image description for screen readers and search engines.

---

## 9. Reference

**Content model**

| Kind | Name | Notes |
| --- | --- | --- |
| Single type | Global Settings | Site name, default SEO, header and footer navigation, footer text, 404 text, loader phrases |
| Single type | Home Page | Hero, introduction, properties heading, services, SEO |
| Single type | About Page | Hero and marquee images, background, mission & vision, approach, values, call to action, SEO |
| Single type | Projects Page | Properties page heading, filter labels, all detail-page labels, SEO |
| Single type | Contact Settings | Email, phone, address, social links, contact panel copy, form labels, roles, messages |
| Collection | Projects | Properties: every listing field, related properties, dynamic zone of sections, SEO |
| Collection | Contact Submissions | First/last name, email, role, message, source page, hashed IP, user agent. No Draft & Publish; never public. |

Components live in `cms/src/components/` (`shared.*`, `sections.*`, `project.*`).

**Environment files**

- `cms/.env.example`: local CMS secrets and database settings. Not needed on Strapi Cloud.
- `frontend/.env.example`: website settings, listed in step 6.

**Troubleshooting**

| Symptom | Cause / fix |
| --- | --- |
| Site shows "Content is being prepared" | Strapi is unreachable, or the page's single type is not published. Check `STRAPI_URL` and publish the entry. The site retries automatically within a minute. |
| Contact form shows an error | `STRAPI_CONTACT_API_TOKEN` is missing, or its token lacks Contact-submission → create. |
| Images don't load | Make sure `STRAPI_URL` uses `https://` and matches the Cloud project. If media moved to another host, set `STRAPI_MEDIA_URL`. |
| Edits take up to an hour to appear | The webhook is missing or failing. Trigger it from Settings → Webhooks and check that it returns `200`. |
| First page load after a quiet period is slow | Expected on 💳 Starter: the CMS wakes from sleep. Cached pages are still served. Pro and Business are always on. |
