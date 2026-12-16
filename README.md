# lambda_software landing page

![Deploy](https://github.com/Thijs5/lambdasoftware.be/actions/workflows/deploy.yml/badge.svg)
![Astro](https://img.shields.io/badge/astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-6-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white)
![Tested with Playwright](https://img.shields.io/badge/tested%20with-playwright-2EAD33?logo=playwright&logoColor=white)

Single-page site for **Thijs Dickmans** / lambda_software. Built with Astro, static
output, no framework JavaScript, and the CSS inlined into the HTML so nothing
of ours blocks rendering.

## Develop

```bash
nvm use          # Node 24
npm install
npm run dev       # http://localhost:4321
```

| Command                  | Does                                          |
| ------------------------ | ---------------------------------------------- |
| `npm run dev`             | Dev server with HMR                           |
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
- `public/count.js` unmodified copy of GoatCounter's analytics script

Design decisions and the brand-sheet rating live in `DESIGN.md`.

## Tests

`e2e/` holds a Playwright suite that checks the homepage renders correctly (visual
regression against committed screenshots) and that the SEO endpoints (sitemap,
robots.txt, llms.txt) respond as expected, and that the page keeps working when
analytics is unavailable. It runs alongside type checks on pull requests targeting
`main` and before deployment, so a broken build or a visual regression blocks the release. See the
pinned Playwright version note in `.github/workflows/deploy.yml` before bumping
`@playwright/test`.

The dependency update uses Astro 7.4.1, Astro Check 0.9.11, Playwright 1.64.1
and TypeScript 6.0.3. TypeScript stays on the newest compatible major supported
by Astro Check. The Playwright CI image must match the installed test version;
refresh and review desktop and mobile screenshots after intentional copy or
browser changes, then run the suite against those baselines before deploying.

## Dependency updates

The Renovate GitHub App needs access to this repository. On the default branch,
`renovate.json` schedules routine updates on Mondays from midnight to 06:00
Brussels time with up to five concurrent PRs. Security fixes based on GitHub
alerts can open at any time. Review and merge manually.

Related Astro and Actions minor and patch updates are grouped. Keep the
Playwright test package and CI browser image together, and align Node versions
across `.nvmrc` and Docker. Pull requests run read-only checks without deploying.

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
| `GOATCOUNTER_CODE` | optional; `MYCODE` from `MYCODE.goatcounter.com`. Unset = no analytics |

## Analytics

[GoatCounter](https://www.goatcounter.com) counts pageviews and clicks on the
email and LinkedIn links. It is only in builds that have
`PUBLIC_GOATCOUNTER_CODE` set, which the deploy workflow takes from the
`GOATCOUNTER_CODE` variable above. To leave out your own visits, open
`https://lambdasoftware.be/#toggle-goatcounter` once in each browser.

To update the script: `curl -o public/count.js https://gc.zgo.at/count.js`,
review the diff, run the e2e suite. Background in
`docs/adr/0005-goatcounter-analytics.md`.

## Manual deploy

Trigger a deploy manually from the Actions tab (`workflow_dispatch`) if needed.

## Social share image

Optional: drop a 1200x630 PNG at `public/og.png` (already referenced in
`src/data/site.ts`).
