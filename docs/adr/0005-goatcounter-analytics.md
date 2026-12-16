# 5. Count visits with GoatCounter

## Status

Accepted

## Context

We want to know where visitors come from and whether they use the contact
links. GitHub Pages gives no access to server logs, so counting has to happen
in the page. The site should stay fast, free of a consent banner if
possible, and must never break because an analytics service is down.

## Decision

Use hosted GoatCounter: free for small businesses, open source, no cookies,
aggregate data only.

- `public/count.js` is an unmodified copy of GoatCounter's script, served from
  our own origin. No third-party code runs on the page, and an outage only
  loses counts.
- The script loads `async` and no other code refers to it. Contact links are
  plain links with a `data-goatcounter-click` attribute.
- It is enabled by the `GOATCOUNTER_CODE` Actions variable, so local builds
  have no analytics.
- The footer tells visitors that visits are counted.
- `e2e/analytics.spec.ts` covers the script or the service being unavailable.

## Consequences

- There is no consent banner. This is a judgement call, not a certainty: the
  script sets no cookies, but it reads a `skipgc` key from `localStorage` (the
  owner's opt-out switch) and the screen size. Belgium has no explicit
  exemption for analytics under its ePrivacy rules. Revisit if the regulator
  gives clearer guidance.
- `count.js` has to be updated by hand.
- Visitors with ad blockers are partly missed, and crawlers reading
  `/llms.txt` are not counted at all.
