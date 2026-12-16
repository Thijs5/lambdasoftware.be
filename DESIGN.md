# Design notes

## Logo

The mark is a solid lambda built from 13 triangles on a 400x400 grid, with a soft
shadow where the two strokes cross. It has been the logo since 2026-12-16.

- `docs/logo-solid.svg` is the master file, with `docs/logo-solid.png` as a
  1024px export. `public/favicon.svg` is an identical copy.
- `src/components/Logo.astro` draws the same shape inline and adds the wordmark.
- The mark is `#7C3AED`. The `onDark` variant, used in `public/og.png`, is
  `#A78BFA`. The site header and footer use `#7C3AED` in dark mode too.
- The wordmark is JetBrains Mono in ink, or white on dark. Its underscore is drawn
  as a short, raised accent bar so it stays crisp at any size.
- `public/apple-touch-icon.png` has a solid white background and space around the
  mark, because iPhones round the corners and don't keep transparency.
- Minimum size: 16px for the mark, 96px wide with the wordmark.
- Clear space on all sides: the height of the mark.
- If the shape changes, update all of these files, the PNG icons, `public/og.png`
  and the brand sheet.

## Brand sheet

`docs/brand-sheet.png` is exported from `docs/brand-sheet.html`, which uses the
site's own fonts, screenshots and share image. Edit the HTML, then run this from the
repository root (after `npm ci` and `npx playwright install chromium`):

    npx playwright screenshot --viewport-size=3072,2048 "file://$PWD/docs/brand-sheet.html" docs/brand-sheet.png

## Tokens

Defined in `src/styles/global.css`.

### Colours

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page background | `--bg` | `#FFFFFF` | `#0A0A0A` |
| Section background | `--bg-band` | `#F3F4F6` | `#131313` |
| Cards | `--card` | `#FFFFFF` | `#161616` |
| Headings, wordmark | `--ink` | `#0A0A0A` | `#FFFFFF` |
| Body text | `--text-body` | `#334155` | `#CBD5E1` |
| Secondary text | `--text-muted` | `#475569` | `#94A3B8` |
| Borders | `--border` | `#E2E8F0` | `#262626` |
| Links, accent text | `--accent-text` | `#6D28D9` | `#A78BFA` |
| Fills, logo, focus ring | `--accent` | `#7C3AED` | `#7C3AED` |

Use `--accent-text` for text instead of `--accent`: on the dark background `#7C3AED`
only reaches 3.5:1. The text colours above reach at least 6.4:1 on the page and
section backgrounds, above the 4.5:1 that WCAG AA asks for.

### Type

Manrope for headings and text, JetBrains Mono for the wordmark,
VAT number and terminal. System fonts are the fallback.

| Element | Size | Weight |
| --- | --- | --- |
| Homepage headline | up to 64px, scales with its column | 700 |
| Section heading | 26 to 34px, scales with the window | 700 |
| Service title | 17px | 700 |
| Introduction | 18px | 400 |
| Body | 16px, line height 1.65 | 400 |

### Space and shape

- Spacing uses a 4px base, `--space-1` (4px) to `--space-24` (96px).
- Content is at most 1120px wide, with 32px side gutters, or 20px on phones.
- Corners: `--radius` 8px for buttons, `--radius-lg` 12px for cards and the terminal.

## Footer

Use one continuous background without dividers. Group the wordmark, location
and legal details in the first column alongside navigation and contact links.
On phones, keep the copyright and VAT number left-aligned near the bottom.
Right-align only the back-to-top link on the final row.

## Contact

The “Discuss your project” button opens an email draft. Its envelope icon distinguishes
it from the Contact navigation link, which scrolls to the contact details.

## Services

Use a single 16px dot grid across the section. The dots gain contrast near
the pointer and show faintly through the 90% opaque card backgrounds.
Keep the icons, text and borders solid. The icons and background stay still
with reduced motion or on touch-only devices.

### Mobile

Below 707px the two 320px columns, borders, gap and page gutters no longer fit.
Use a flat list with icons beside titles, full-width descriptions and a thin
divider between services. Keep the bordered grid at wider widths.

## Homepage introduction

Keep “Lambda builds” fixed and rotate the purple service line every 3.5 seconds.
Reserve the same space for every phrase, including room for descenders. Use a static
heading for reduced motion. The leftmost terminal dot echoes the purple line.

Use a second paragraph above the project link to explain how a small improvement to existing tools can make custom software more affordable. Avoid promising a specific saving.
Use everyday examples to explain integrations and automation. Address customers directly and refer to Lambda Software in the third person. Pair the service title with a short
company introduction, stacking them on phones. The project link takes visitors to contact details, where a short description is enough.
Keep consulting visible in the navigation and introduce the technical stack
in the context of joining an existing development team. Link to `#consulting`
and retain `#stack` for existing bookmarks.

## Performance choices

- Astro static output, **no islands / no framework JS**. Client JS is limited to
  the rotating headline, the Services pointer effect, the terminal type-in script
  and the async analytics script.
- `build.inlineStylesheets: 'always'` + `compressHTML`: the page is one HTML
  request with no render-blocking CSS.
- Two web fonts (Manrope, JetBrains Mono), the one deliberate trade against the
  original zero-KB-fonts brief, made when the design system adopted a real type
  pairing. Self-hosted from the `@fontsource-variable` packages (latin subset)
  and preloaded, so loading the page contacts no third party for fonts.
- Analytics (GoatCounter, see `docs/adr/0005-goatcounter-analytics.md`) loads
  async from our own origin and only sends its count to `goatcounter.com`.
- SVGs carry explicit `width`/`height` to avoid layout shift.
- `public/og.png` (1200x630) is a static asset generated once from the same
  tokens/logo markup as the live page, not rendered at request time.

## History

- 2026-09-11: first version, based on a brand sheet with a two-blade mark. Later
  that day the site moved to the Lambda Software Design System: a crossed-strip
  mark, Manrope and JetBrains Mono.
- 2026-12-16: new solid mark, homepage copy for small and medium-sized businesses,
  and a redesigned footer.

The original brand sheet and the notes on it are in git at `1ba2f1f`.
