# lambda_software landing page

![Deploy](https://github.com/Thijs5/lambdasoftware.be/actions/workflows/deploy.yml/badge.svg)
![Astro](https://img.shields.io/badge/astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-6-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white)
![Tested with Playwright](https://img.shields.io/badge/tested%20with-playwright-2EAD33?logo=playwright&logoColor=white)

Single-page site for **Thijs Dickmans** / lambda_software. Built with Astro, static
output, no framework JavaScript, and the CSS inlined into the HTML so nothing
of ours blocks rendering.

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

To run a script in the container: `docker compose exec dev npm run check`. The e2e
suite needs browsers that this image doesn't include.

| Command                  | Does                                          |
| ------------------------ | ---------------------------------------------- |
| `npm run dev`             | Docker Compose preview with live reload       |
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

The dependency update uses Astro 7.5.2, Astro Check 0.9.12, Playwright 1.66.0
and TypeScript 6.0.3. TypeScript stays on the newest compatible major supported
by Astro Check. The Playwright CI image must match the installed test version;
refresh and review desktop and mobile screenshots after intentional copy or
browser changes, then run the suite against those baselines before deploying.

The `overrides` entry in `package.json` keeps `@emnapi/core` and `@emnapi/runtime`
on the same version. Without it npm mixes 2.x and 1.x after the Astro 7.5 update
and `npm run check` fails with "convertToTsx is not a function". Try removing it
on the next Astro or Astro Check update.

## Dependency updates

The Renovate GitHub App needs access to this repository. On the default branch,
`renovate.json` schedules routine updates on Mondays from midnight to 06:00
Brussels time with no cap on concurrent PRs. Security fixes based on GitHub
alerts can open at any time. Review and merge manually.

Related Astro and Actions minor and patch updates are grouped. Keep the
Playwright test package and CI browser image together, and align Node versions
across `.nvmrc` and Docker. Pull requests run read-only checks without deploying.

## Deploy (GitHub Pages, lambdasoftware.be)

Every push to `main` runs `.github/workflows/deploy.yml`: it type-checks, runs
the e2e suite, builds the site with Astro and publishes `dist/` to GitHub Pages.

The custom domain comes from `public/CNAME`, copied into `dist/` by the build.
See `docs/adr/0004-migrate-hosting-to-github-pages.md` for why it is hosted there.

One-time setup:

- **Repo Settings → Pages → Build and deployment → Source: "GitHub Actions"**
  (this repo must be public — GitHub Pages' free tier requires it for a
  public custom domain).
- Optional: **Repo Settings → Secrets and variables → Actions → Variables**: set
  `GOATCOUNTER_CODE` to the `MYCODE` from `MYCODE.goatcounter.com`. Unset = no
  analytics.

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
