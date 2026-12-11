# DUASSA website

The website for **duassa.org**. It is a static site built with [Astro](https://astro.build), edited through
[Sveltia CMS](https://sveltiacms.app) at **duassa.org/admin**, and hosted for free on GitHub Pages.

| Module   | Page(s)                                  | Edited in the admin panel under |
| -------- | ---------------------------------------- | ------------------------------- |
| Home     | `/`                                      | Site settings (intro text)      |
| About    | `/about/`                                | About page                      |
| People   | `/people/`, `/people/<name>/`            | People                          |
| News     | `/news/`, `/news/<item>/`                | News                            |
| Blog     | `/blog/`, `/blog/<post>/`                | Blog posts                      |
| Events   | `/events/`, `/events/<event>/`           | Events                          |
| Research | `/research/`, `/research/<item>/`        | Research                        |
| Contact  | `/contact/`                              | Site settings (email, form key) |

The site also has search (`/search/`), an RSS feed (`/rss.xml`) and a sitemap.

## How it works

```
Editor at duassa.org/admin ──saves──▶ commit to `main` on GitHub
                                             │
                                             ▼
                         GitHub Actions builds the site (~1–2 min)
                                             │
                                             ▼
                           GitHub Pages serves it at duassa.org
```

- All content is Markdown files in `src/content/` plus `src/data/settings.json`. There is no database.
- The site rebuilds on every change to `main` and again **every night**, so events move from "Upcoming" to
  "Past" on their own.
- Posts, events and research items marked **Draft** are left off the live site.

---

## For editors

1. Go to **https://duassa.org/admin/** and sign in.
2. Pick a section on the left (Blog posts, News, Events, People, Research, About page, Site settings).
3. Click **New** to add something, or click an existing item to edit it.
4. Click **Save**. The change is live in about two minutes.

Tips:

- **News** is for announcements from the organization and for members' achievements, such as scholarships and awards. The latest news is shown on the home page, and news linked to a member also appears on their People page.
- **Blog posts** are for stories and articles. They appear on the Blog page and the home page.
- **Drafts:** tick **Draft** to save something without publishing it.
- **Authors and members** are picked from People, so add a person first.
- **Event times** are entered in Edmonton time (the organization's time zone), whatever time zone you are in.
- **Images:** uploads are stored in the repository, so please keep them under ~1 MB (resize large photos first).
- **People photos** go in `public/uploads/people/`, named after the person (e.g. `marlon-mallillin.jpg`). Photos uploaded on a person's page in the admin panel are saved there automatically. Square photos work best.

---

## One-time setup

### 1. Move to the `main` branch

GitHub Pages deploys from `main`, and the admin panel saves to `main`. Merge this setup into `main` and make
it the repository's default branch (**Settings → General → Default branch**). The nightly rebuild only runs
from the default branch.

> **Tip:** consider moving the repository into a free GitHub **organization** for DUASSA (Settings → General →
> Transfer), so that access doesn't depend on one person's account. If you do, update `repo:` in
> `public/admin/config.yml`.

### 2. Turn on GitHub Pages

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. Push to `main` (or open the **Actions** tab and run **Build and deploy to GitHub Pages**).
3. The repository must be **public** for Pages on a free GitHub plan. That's fine: the site content is
   public anyway. Never commit passwords or private keys.

### 3. Connect duassa.org

At the company where duassa.org is registered (your DNS provider), add these records:

| Type  | Name / Host | Value                     |
| ----- | ----------- | ------------------------- |
| A     | `@`         | `185.199.108.153`         |
| A     | `@`         | `185.199.109.153`         |
| A     | `@`         | `185.199.110.153`         |
| A     | `@`         | `185.199.111.153`         |
| AAAA  | `@`         | `2606:50c0:8000::153`     |
| AAAA  | `@`         | `2606:50c0:8001::153`     |
| AAAA  | `@`         | `2606:50c0:8002::153`     |
| AAAA  | `@`         | `2606:50c0:8003::153`     |
| CNAME | `www`       | `jimuelceleste.github.io` (or `<org-name>.github.io` after a transfer) |

Then:

1. **Settings → Pages → Custom domain:** enter `duassa.org` and save. GitHub checks the DNS records; this can
   take from a few minutes up to a day.
2. Once the check passes, tick **Enforce HTTPS**.
3. Recommended: verify the domain under your account's (or organization's) **Settings → Pages → Add a
   domain**. This stops anyone else from pointing their GitHub Pages site at duassa.org.

(`public/CNAME` already contains `duassa.org`.)

### 4. Set up admin sign-in

The admin panel is at `/admin/`. Choose one of these:

**A. Sveltia CMS Additions (recommended).** This is a free Cloudflare Worker. Editors get accounts with
roles (admin, editor, viewer) and **do not need GitHub accounts**.

1. Follow the [Additions setup guide](https://github.com/sveltia/sveltia-cms-additions/blob/main/docs/setup.md):
   deploy the Worker with the **Deploy to Cloudflare** button and keep the `ADMIN_SECRET` in a password manager.
2. In `public/admin/config.yml`, uncomment `auth_type: additions` and `base_url:`, and set `base_url` to your
   Worker's URL.
3. Open `https://duassa.org/admin/`, choose **Use Admin Secret** and follow the wizard. It creates the first
   admin and a GitHub App, which you install on **this repository only**.
4. Add editors under **Administration → Users**.
5. Work through the security checklist at the end of that guide, for example the branch ruleset and 2FA.

**B. GitHub access token (no setup, for technical users).** Anyone with write access to the repository can
choose **Sign In with Token** on the admin page and paste a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) that has
**Contents: Read and write** on this repository only.

**C. Sign in with GitHub.** If every editor has a GitHub account, the
[Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) Worker adds a "Sign in with GitHub"
button. Add editors as collaborators with write access.

### 5. Turn on the contact form

1. Get a free access key at [web3forms.com](https://web3forms.com) using the inbox that should receive messages.
2. In the admin panel go to **Site settings → Contact form access key**, paste the key and save.

Until a key is set, the Contact page shows the email address instead of the form. The key is meant to be
public: it only allows sending messages to your inbox.

### 6. Make it yours

- Replace the sample content: the About page, the people, posts, events and research.
- Update **Site settings**: name, tagline, email and social links.
- The logo is `public/logo.png` (transparent background); the browser-tab icon is `public/favicon.ico`, made from the same logo.
  If you replace the logo, regenerate the icon too.
- Brand colours are at the top of `src/styles/global.css` (`--color-brand-*`, `--color-accent-*`, `--color-paper*`).
- The font is Barlow, installed from npm and served with the site. Change it with `--font-sans` in the same file.

---

## For developers

Requires Node.js 22.23.4 or later (see `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321 (draft content is shown in dev)
npm run build     # production build into dist/, plus the search index
npm run preview   # serve dist/ locally
npm run check     # type-check
```

Site search only works after `npm run build` (use `npm run preview` to try it).

To try the admin panel locally, run `npm run dev`, open `http://localhost:4321/admin/index.html` in Chrome or
Edge, and choose **Work with Local Repository**. Then select this folder. Edits go straight to your files.

See `deployment.md` for the full local testing checklist.

### Site address and links

Until duassa.org is connected, GitHub Pages serves the site from a sub-folder:
`https://jimuelceleste.github.io/duassa_website/`. The deploy workflow asks GitHub for the current address and
passes it to the build as `SITE_URL`. `astro.config.mjs` turns that address into Astro's `site` and `base`, so
the same code works with or without the sub-folder. Locally, `SITE_URL` defaults to `https://duassa.org/`.

For this to work, **write every internal link or image path through `withBase()`** from `src/lib/url.ts`, for
example `href={withBase('/events/')}` or `src={withBase(photo)}`, never as a bare `href="/events/"`. Links and
images written in Markdown content (`[Contact us](/contact/)`, `/uploads/…`) are prefixed automatically by
`src/lib/markdown-base.mjs`.

### Project layout

```
.github/workflows/deploy.yml   Build + deploy on push to main, nightly, or manually
public/
  admin/index.html             Loads Sveltia CMS
  admin/config.yml             Admin panel forms: one entry per module
  uploads/                     Images and files uploaded in the admin panel
    people/                    Profile photos for the People pages
    news/                      Photos for News items
  CNAME, robots.txt, logo.png, favicon.ico
src/
  content.config.ts            Fields of every module (checked at build time)
  content/                     pages/ people/ news/ blog/ events/ research/ (Markdown)
  data/settings.json           Site settings
  lib/                         Shared helpers: settings, dates, content queries, nav, choice lists
  components/  layouts/        UI building blocks
  pages/                       One file per route
  styles/global.css            Tailwind CSS, brand colours and fonts
```

### Adding or changing a field

A field is defined in two places, and they must match:

1. `src/content.config.ts`, the schema the build checks content against.
2. `public/admin/config.yml`, the form editors fill in.

Choice lists (people groups, post types, research types and statuses) are in `src/lib/constants.ts` and in the
`select` options in `config.yml`.

If a saved entry doesn't match the schema, the build fails and the live site stays on the last good version.
The error shows up in the **Actions** tab.

### Time zone

Event times are entered and shown in `America/Edmonton`. To change it, update both `input_timezone` on the event
fields in `public/admin/config.yml` and `timezone` in Site settings.

### Updating Sveltia CMS

`public/admin/index.html` loads the latest `5.x` release from the unpkg CDN. To pin an exact version, change
`@sveltia/cms@5` to, for example, `@sveltia/cms@5.7.2`.
