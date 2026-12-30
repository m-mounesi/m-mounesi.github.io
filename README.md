# Mounesi Portfolio

A single-page Astro portfolio for [m-mounesi.github.io](https://m-mounesi.github.io/).

## Development

Use Node.js 22.12 or later and run `npm ci`. Start the local server with
`npm run dev -- --background` and open the reported localhost URL.
The default port is 4321; Astro selects another port if it is occupied.
Edit `src/pages/index.astro` to change the page.

Use `npm run dev -- status`, `npm run dev -- logs`, and `npm run dev -- stop` to manage the server.

## Portfolio content

Edit `src/content/portfolio.ts` for the hero, principles, expertise, project and contact copy.
Keep project IDs unique. The hero's webhook diagram is an illustrative example.
Use a `mailto:` URL for email and full HTTPS URLs for professional profiles.

Palette tokens are in `src/styles/global.css`. The red copper refinement is approved.
The diagram plays one trace on first view and provides a keyboard-accessible Replay
trace button. Reduced motion uses a static result; the diagram and project disclosures
remain readable without JavaScript.

## Checks and deployment

Run `npm run format:check`, `npm run check`, and `npm run build` before pushing.
The build writes static files to `dist/`.

The deployment target is the root of `m-mounesi.github.io`, served from
`m-mounesi/m-mounesi.github.io`. GitHub Actions deploys pushes to `main`.

## Trace verification

The browser checks in `scripts/verify-trace.js` cover initial visibility, keyboard replay,
rapid restarts, live reduced-motion changes, mobile layout, component cleanup and the
JavaScript-disabled fallback. Run a production preview on port 4325, open a Firefox
session with Playwright CLI, then execute the verification function.

```sh
npm run build
npm run preview -- --background --host 127.0.0.1 --port 4325
npx --yes --package @playwright/cli playwright-cli -s=trace open about:blank --browser firefox
npx --yes --package @playwright/cli playwright-cli -s=trace run-code --filename scripts/verify-trace.js
```

The result should report seven passing checks. Use `npm run preview -- stop` and
`npx --yes --package @playwright/cli playwright-cli -s=trace close` to stop the test sessions.

## Final verification and handoff

Run the production layout, keyboard, link, font and contrast checks in the same CLI session.

```sh
npx --yes --package @playwright/cli playwright-cli -s=trace run-code --filename scripts/verify-portfolio.js
```

See [the handoff](docs/handoff.md) for the initial verification record and release status.
