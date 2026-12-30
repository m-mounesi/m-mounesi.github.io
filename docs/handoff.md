# Portfolio handoff

Checkpoint 4 was verified locally on 2026-12-30. The results below describe that
checkpoint, before the portrait, real project details and contact links were added.

## Verification results

- Formatting, Astro checks, static build and Git whitespace checks passed.
- Production page checked in Firefox at 1260px, 820px, 390px and 320px with the
  case study expanded. No horizontal overflow or clipped text/controls was detected.
- Desktop and tablet have two hero columns; mobile has one. Disclosure content follows
  the same breakpoint.
- Skip link, visible keyboard focus, Enter/Space disclosure controls and direct
  Work, About, Expertise and Contact fragments passed, including refresh.
- Both self-hosted fonts loaded. All built JavaScript, CSS and font references resolve
  under `/mounesi.github.io/`. One HTML page is generated, without starter branding or fixtures.
- Sampled text contrast ranged from 5.74:1 to 10.15:1. Diagram small copper text on the
  raised surface is 5.17:1. Focus outlines and diagram labels complement color cues.
- Seven Trace checks passed, covering rapid keyboard replay, initial and live reduced
  motion, first-visible playback, cleanup, reconnection, mobile controls and no-JavaScript reading.
- Browser zoom shortcuts were ineffective in this automation environment. The 200% check
  used equivalent reflow for a 1260×900 display through a 630×450 CSS viewport at 2× pixel
  density, with expanded details. It passed without overflow or clipping. Native browser
  zoom was not directly verified.
- No page exceptions or failed resource responses were observed by the portfolio check.

These are local browser and source checks, not a screen-reader audit or remote deployment test.

## Current content

Edit `src/content/portfolio.ts` for approved copy, selected projects and contact links.
The hero diagram is an illustrative webhook delivery example. Its SVG lives in
`src/components/ArchitectureDiagram.astro`. The Experience section is out of scope.

## Reproducing the checks

Use the README commands to build and start the production preview on port 4325, then
run both `scripts/verify-portfolio.js` and `scripts/verify-trace.js` through Playwright CLI's
`run-code --filename`. The first checks layout, content, links, fonts and contrast.
The second reports seven interaction scenarios. They require a Firefox installation
available to Playwright CLI.

## Publishing status

The local release branch is `codex/clean-astro`. Astro builds the portfolio for
`https://m-mounesi.github.io/`, and the repository remote is
`m-mounesi/m-mounesi.github.io`. The portrait is resized to 512 pixels wide with
embedded camera metadata removed.

The existing homepage is served by the current remote `main`. Reconcile that branch
with the local portfolio and preserve the live revision as a rollback point before
merging. The GitHub Actions workflow deploys pushes to `main`. Push and deployment
await user review.
