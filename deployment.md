# Local testing manual

How to run and test the DUASSA website on your own computer before changes reach `main`, which is what goes
live at duassa.org.

The site is a static [Astro](https://astro.build) site. Testing locally means:

1. a **dev server**, which reloads the page as you edit and also shows draft content, and
2. a **production build** served with `preview`, which is exactly what GitHub Actions deploys to GitHub Pages.

Always finish with the production build (section 4). Some features, such as search, work only there.

---

## 1. Prerequisites

| Tool    | Version                          | Check with        |
| ------- | -------------------------------- | ----------------- |
| Node.js | 22.23.4 or later (see `.nvmrc`)  | `node -v`         |
| npm     | comes with Node.js               | `npm -v`          |
| Git     | any recent version               | `git --version`   |
| Browser | Chrome or Edge (needed for the local admin panel) | |

If you use [nvm](https://github.com/nvm-sh/nvm), this picks the right Node version from `.nvmrc`:

```bash
nvm install
```

```bash
nvm use
```

## 2. Get the code and install dependencies

```bash
git clone https://github.com/jimuelceleste/duassa_website.git
```

```bash
cd duassa_website
```

Use `npm ci`, the same command the deploy workflow runs. It installs the exact versions in
`package-lock.json`:

```bash
npm ci
```

## 3. Run the dev server

```bash
npm run dev
```

Open **http://localhost:4321**. Pages reload when you save a file. Stop the server with `Ctrl+C`.

Things that differ from the live site in dev mode:

- **Drafts are shown.** Posts, events and research items with `draft: true` appear in dev but are left out of
  the production build.
- **Search does not work.** The search index is created by `npm run build` (see section 4).
- **The admin panel is at `/admin/index.html`**, not `/admin/`. In dev, `/admin/` shows the "Page not found"
  page. Both addresses work in the production build.

> If the command prints `Dev server running at http://localhost:4321 (pid …)` and returns to the prompt, it
> has started in the background (this happens when the terminal is not interactive). Use `npx astro dev status`,
> `npx astro dev logs` and `npx astro dev stop` to check on it, read its logs or stop it.

## 4. Test the production build

This is the closest you can get to the live site without deploying.

### 4.1 Type-check

```bash
npm run check
```

Expected result: `0 errors`.

### 4.2 Build

```bash
npm run build
```

This runs `astro build`, which writes the site to `dist/`, and then `pagefind`, which builds the search index in
`dist/pagefind/`. Expected output ends with lines like:

```
[Building search indexes]
Total:
  Indexed 1 language
  Indexed 12 pages
```

The number of pages grows as you add content. If the build fails, the live site would also fail to update.
See section 7.

### 4.3 Preview

```bash
npm run preview
```

Open **http://localhost:4321** and stop with `Ctrl+C`. (If it starts in the background, stop it with
`npx astro preview stop`.)

### 4.4 Test the GitHub Pages sub-folder address

Until duassa.org is connected, GitHub Pages serves the site at
`https://jimuelceleste.github.io/duassa_website/`, so every link, image and stylesheet needs the
`/duassa_website/` prefix. The deploy workflow handles this by setting `SITE_URL`. To build and preview exactly
that version locally, set `SITE_URL` for both commands:

```bash
SITE_URL=https://jimuelceleste.github.io/duassa_website/ npm run build
```

```bash
SITE_URL=https://jimuelceleste.github.io/duassa_website/ npm run preview
```

Open **http://localhost:4321/duassa_website/**. The page should be fully styled, and every link should stay
under `/duassa_website/`. To find links that are missing the prefix (this should print nothing):

```bash
grep -rhoE '(href|src|action)="/[^"]*"' dist --include=*.html | grep -v '="/duassa_website' | sort -u
```

(On Windows PowerShell, set the variable first with `$env:SITE_URL="https://jimuelceleste.github.io/duassa_website/"`,
then run `npm run build` and `npm run preview`; clear it afterwards with `Remove-Item Env:SITE_URL`.)

## 5. Test checklist

Work through this list in the preview (section 4.3) before you push to `main`.

### Pages

| Check | URL | Expected |
| ----- | --- | -------- |
| Home | `/` | Tagline, intro text, latest announcements (pinned ones first) |
| About | `/about/` | About page content |
| People | `/people/` | People grouped as Executive Team, Members, Advisors, Alumni |
| Person | `/people/jane-doe/` | Profile page; links to their posts and research |
| Blog | `/blog/` | Blog posts and announcements, newest first, with pagination |
| Announcements | `/announcements/` | Announcements only |
| Events | `/events/` | Upcoming events and past events listed separately |
| Research | `/research/` | Projects and publications |
| Contact | `/contact/` | A form if a Web3Forms key is set, otherwise the contact email |
| Search | `/search/` | Typing a word (e.g. `research`) shows results |
| RSS feed | `/rss.xml` | XML feed of posts |
| Sitemap | `/sitemap-index.xml` | Links to `sitemap-0.xml`; no `/admin` entries |
| Not found | `/does-not-exist/` | The site's "Page not found" page |
| Admin | `/admin/` | The Sveltia CMS sign-in screen |

You can check every route at once from a second terminal while the preview is running:

```bash
for p in / /about/ /people/ /blog/ /announcements/ /events/ /research/ /contact/ /search/ /rss.xml /sitemap-index.xml /admin/ /pagefind/pagefind.js /does-not-exist/; do echo "$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:4321$p") $p"; done
```

Every line should start with `200`, except `/does-not-exist/`, which should be `404`.

### Behaviour

- [ ] **Drafts are hidden.** Set `draft: true` on a post, run `npm run build`, and check that the post is
      missing from `dist/blog/` and from `/blog/`. (It still shows in `npm run dev`; that is expected.)
- [ ] **Events move to "Past".** An event whose `end` (or `start`, if there is no end) is in the past is listed
      under past events. The sample `fall-research-showcase` is past and `winter-welcome-social` is upcoming
      until January 2027.
- [ ] **Event times** are shown in Edmonton time (`timezone` in `src/data/settings.json`).
- [ ] **Navigation and footer** links work, on a narrow (phone-sized) window as well as a wide one.
- [ ] **Images** in `public/uploads/` load where they are used.
- [ ] **Contact form** (only if `contact_form_access_key` is set): sending a message redirects to
      `/contact/thanks/` and the message arrives in the inbox. Note that the redirect goes to
      `https://duassa.org/contact/thanks/`, the live site, not to localhost.

### Content validation

The build checks every Markdown file against `src/content.config.ts`. To confirm this safety net works, break
a file on purpose, for example set `group: wrong` in `src/content/people/jane-doe.md`, and run:

```bash
npm run build
```

The build should fail with a message naming the file and field. Undo the change afterwards.

## 6. Test the admin panel locally

The admin panel can edit your local files directly, without signing in to GitHub.

1. Start the dev server: `npm run dev`.
2. In **Chrome or Edge**, open **http://localhost:4321/admin/index.html**.
3. Choose **Work with Local Repository** and select the project folder (`duassa_website`).
4. Edit or create an entry and click **Save**. The change is written to `src/content/` (or
   `src/data/settings.json`) and the dev server shows it straight away.
5. Run `npm run build` to confirm the saved entry passes validation.

Review what the admin panel changed before you commit:

```bash
git status
```

```bash
git diff
```

Uploaded images are saved in `public/uploads/`. Keep them under about 1 MB.

> The admin panel itself is loaded from the unpkg CDN (`public/admin/index.html`), so this step needs an
> internet connection.

## 7. Troubleshooting

| Problem | Fix |
| ------- | --- |
| `npm ci` fails with an engine or version error | Upgrade Node.js to the version in `.nvmrc`. |
| `npm ci` says the lock file is out of sync | Someone changed `package.json` without updating the lock file. Run `npm install` and commit `package-lock.json`. |
| Port 4321 is already in use | Stop the other server (`npx astro dev stop` / `npx astro preview stop`), or use another port: `npm run dev -- --port 4400`. |
| Build fails with `InvalidContentEntryDataError` or a Zod error | A Markdown file has a missing or invalid field. The message names the file and field. Compare it with `src/content.config.ts`. |
| Build fails reading `settings.json` | Check the JSON is valid (commas, quotes) and that `site_name` and `full_name` are not empty. |
| Search shows nothing | Search only works after `npm run build`, in `npm run preview`. |
| `/admin/` shows "Page not found" in dev | Use `/admin/index.html` in dev. |
| "Work with Local Repository" is missing | Use Chrome or Edge; other browsers do not support local folder access. |
| A change does not show up | Stop the server, delete the `.astro/` folder and start it again. |
| The live `github.io` site has no styling, or links go to `jimuelceleste.github.io/about/` | Paths are missing the `/duassa_website/` prefix. Run the check in section 4.4 and wrap the paths it finds in `withBase()` (see README, "Site address and links"). |
| Deploy fails with `Failed to create deployment (status: 404)` | GitHub Pages is off. Turn it on in **Settings → Pages → Source: GitHub Actions** (the repository must be public on a free plan), then re-run the workflow. |

## 8. From local to live

Once everything passes locally:

1. Commit your changes and push them to a branch.
2. Open a pull request into `main` and merge it.
3. The **Build and deploy to GitHub Pages** workflow (`.github/workflows/deploy.yml`) runs `npm ci` and
   `npm run build`, the same commands as above, then publishes `dist/`. Follow it in the repository's
   **Actions** tab; it takes about 1–2 minutes.
4. Check the live site at https://duassa.org.

If the workflow fails, the live site stays on the last good version. Open the failed run in **Actions** to see
the error, fix it locally with `npm run build`, and push again.

For the one-time GitHub Pages, domain and admin sign-in setup, see `README.md`.
