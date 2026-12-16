# lambda_software landing page

![Deploy](https://github.com/Thijs5/lambdasoftware.be/actions/workflows/deploy.yml/badge.svg)
![Astro](https://img.shields.io/badge/astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-6-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white)
![Tested with Playwright](https://img.shields.io/badge/tested%20with-playwright-2EAD33?logo=playwright&logoColor=white)
![Zero client JS](https://img.shields.io/badge/client--side%20JS-0KB-blue)

Single-page site for **Thijs Dickmans** / lambda_software. Built with Astro, static
output, zero client-side JavaScript, and the CSS inlined into the HTML so the page
loads as one document with one request.

## Develop with Docker Compose

Run `docker compose up --build` and open [the preview](http://127.0.0.1:4321/).
Docker installs dependencies inside the image. Edits to `src/` and `public/`
reload live. Restart with the same command after dependency changes.
Use `docker compose down` to remove the preview. Set `DEV_PORT` to override 4321.

Orca's `orca.yaml` setup hook starts the preview in the background on a free
loopback port for each new workspace when shared hooks are enabled. The setup
output prints the URL. Run `docker compose port dev 4321` to find it again.
The archive hook runs `docker compose down`.

For host-side checks and tests, use Node 24 and `npm ci`. Playwright serves
the production build separately on port 4329.

| Command                  | Does                                          |
| ------------------------ | ---------------------------------------------- |
| `npm run dev`             | Docker Compose preview with live reload                           |
| `npm run build`           | Static build into `dist/`                    |
| `npm run preview`         | Serve the built `dist/` locally               |
| `npm run check`           | Type-check `.astro` / `.ts`                    |
| `npm run test:e2e`        | Run the Playwright regression suite            |
| `npm run test:e2e:update` | Regenerate the Playwright screenshot baselines |

## Edit the content

Everything visible is in `src/data/site.ts`: copy, email, offerings, the "available
for work" toggle. Lines marked `// EDIT` are placeholders.

Structure and styling:

- `src/styles/global.css` design tokens (from `docs/brand-sheet.png`) and base styles
- `src/pages/index.astro` the page sections and their scoped CSS
- `src/pages/llms.txt.ts` machine-readable summary for AI crawlers
- `src/components/Logo.astro` the mark (inline SVG) and wordmark
- `src/layouts/Base.astro` `<head>`, meta, Open Graph, structured data

Design decisions and the brand-sheet rating live in `DESIGN.md`.

## Tests

`e2e/` holds a Playwright suite that checks the homepage renders correctly (visual
regression against committed screenshots) and that the SEO endpoints (sitemap,
robots.txt, llms.txt) respond as expected. It runs on every push as a required step
before deploy, so a broken build or a visual regression blocks the release. See the
pinned Playwright version note in `.github/workflows/deploy.yml` before bumping
`@playwright/test`.

The dependency update uses Astro 7.4.1, Astro Check 0.9.11, Playwright 1.64.1
and TypeScript 6.0.3. TypeScript stays on the newest compatible major supported
by Astro Check. The Playwright CI image must match the installed test version;
refresh and review desktop and mobile screenshots after intentional copy or
browser changes, then run the suite against those baselines before deploying.

## Deploy (KonsoleH + GitHub Pages, lambdasoftware.be)

**Temporary dual-deploy** — see
`docs/adr/0004-migrate-hosting-to-github-pages.md`: KonsoleH has no working
HTTPS for this domain (no SSL certificate installed), so the site is moving
to GitHub Pages, which issues one automatically. Once DNS is repointed at
Pages and HTTPS is confirmed working there, the SFTP step and its
secrets/variables below get removed and this section gets rewritten for
Pages only.

Every push to `main` runs `.github/workflows/deploy.yml`: it runs the e2e suite,
type-checks and builds the site with Astro, then:

- pushes the contents of `dist/` to the KonsoleH webspace over SFTP, and
- publishes the same `dist/` to GitHub Pages.

Plain static files, no runtime needed on either target. The custom domain for
Pages comes from `public/CNAME`, copied into `dist/` by the build.

One-time setup:

**Repo Settings → Pages → Build and deployment → Source: "GitHub Actions"**
(this repo must be public — GitHub Pages' free tier requires it for a
public custom domain).

**Repo Settings → Secrets and variables → Actions**:

Secrets tab:

| Secret          | Value              |
| --------------- | ------------------ |
| `SFTP_USERNAME` | FTP/SFTP username  |
| `SFTP_PASSWORD` | FTP/SFTP password  |

Variables tab:

| Variable           | Value                                                     |
| ------------------ | ---------------------------------------------------------- |
| `SFTP_HOST`        | host from the KonsoleH FTP/SFTP panel                      |
| `SFTP_PORT`        | usually `22`                                               |
| `SFTP_REMOTE_PATH` | webspace folder that serves the domain (e.g. `/httpdocs`)  |

Trigger a deploy manually from the Actions tab (`workflow_dispatch`) if needed.

## Social share image

Optional: drop a 1200x630 PNG at `public/og.png` (already referenced in
`src/data/site.ts`).
