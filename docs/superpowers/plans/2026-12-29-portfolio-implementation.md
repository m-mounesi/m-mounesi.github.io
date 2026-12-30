# Copperplate Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved single-page portfolio with replaceable project and contact placeholders.

**Architecture:** Generate the content as static Astro HTML, with native fragment navigation
and disclosures. Add a small TypeScript enhancement for the illustrative SVG request trace.
Keep copy in a typed content module so real projects and contact links can be added later.

**Tech Stack:** Existing Astro, TypeScript, CSS, SVG and browser APIs. No client framework or backend.

**Spec:** `docs/superpowers/specs/2026-12-29-portfolio-design.md`.

## Global Constraints

- Use one static Astro page at the configured GitHub Pages base, `/mounesi.github.io/`.
- Use two equal columns above 740px and one column at or below 740px.
- Preserve navigation, case studies and diagram meaning without JavaScript.
- With reduced motion, skip travel, transitions and smooth scrolling.
- Omit empty sections. Do not invent professional claims or contact destinations.
- Run the server with `npm run dev -- --background` and manage it through Astro commands.
- Work on `codex/clean-astro`. Do not push or publish as part of implementation.

## File Responsibilities

- `src/content/portfolio.ts` holds approved copy, one illustrative project, pending contacts
  and an initially empty Experience collection with a type for future entries.
- `src/pages/index.astro` renders page metadata, hero, native navigation, About, Expertise,
  optional Experience and Contact. Use `#work`, `#about`, `#expertise` and `#contact` IDs.
- `src/components/ProjectCaseStudy.astro` renders one preview and its native disclosure.
- `src/components/ArchitectureDiagram.astro` owns accessible SVG markup and its trace enhancement.
- `src/styles/global.css` owns Copperplate tokens, typography, layout and motion rules.
- `README.md` explains content replacement, local checks and the base URL.

## Review Focus

- No JavaScript or font loading failure must prevent reading or opening case studies.
- A 320px viewport, long titles or 200% zoom must not clip text or controls.
- Restarting a trace or enabling reduced motion mid-run must leave one valid end state.
- Empty Experience and pending contacts must not create dead navigation or fake links.
- Refreshing a fragment URL under the repository base must retain the intended section.

### Task 1 — Page foundation and hero

**Interfaces:** Export `portfolio` from the content module. Page sections consume this
object. Use a single shared stylesheet and no persistent application state.

- [x] Record the spec's exact hero copy and design tokens, then build the document shell
      with title `Mohammad Reza Mounesi | Backend Engineer` and a matching meta description.
- [x] Use self-hosted Ubuntu Sans and Ubuntu Mono, verifying the Fontsource package names
      before adding dependencies. Keep Arial/sans-serif and monospace fallbacks.
- [x] Add semantic navigation, a skip link, visible keyboard focus and the two hero actions.
      Add the remaining section anchors with their actual headings so actions already work.
- [x] Implement the split/stack breakpoint, 1200px content cap and minimum 16px prose.
- [x] Run `npm run check`, `npm run format:check` and `npm run build`.
      Expected — all commands pass and the build produces one page at the configured base.
- [x] Inspect 1260px, 820px, 390px and 320px. Verify legible fallback fonts and no clipping.
- [x] Commit this task by its changed paths with message `Build Copperplate portfolio foundation`.

### Task 2 — Content, disclosures and pending contacts

**Interfaces:** `ProjectCaseStudy.astro` accepts a typed project object exported by the
content module. The page consumes `portfolio.projects`, `portfolio.experience` and
`portfolio.contacts`; Experience entries contain role, organization, period and summary.
Pending contacts have a label and no URL. Render an anchor only when a URL exists.

- [x] Populate the four About principles and three Expertise groups verbatim from the spec.
- [x] Add the explicitly labeled illustrative project. Explain its hypothetical problem,
      constraints, architecture, example decision and trade-off inside a native disclosure.
      Omit invented contributions and outcomes. Add no source or demo links yet.
- [x] Implement Read case study and Close case study labels using CSS or native HTML so
      labels remain meaningful without JavaScript. Keep projects independently expandable.
- [x] Show Email, GitHub and LinkedIn with the pending-links explanation. Render the
      optional Experience block and its navigation only when the collection is nonempty.
- [x] Verify keyboard disclosure toggling and reading with JavaScript disabled. Temporarily
      supply a long project title and one Experience entry, verify layout/conditional rendering,
      then restore the approved placeholder and empty Experience before committing.
- [x] Run formatting, Astro checks and build. Expected — all pass, no broken anchors,
      no Experience section in the empty state, no clickable pending contacts.
- [x] Commit by changed paths with message `Add approved portfolio content and case study placeholder`.

### Task 3 — Trace and interface motion

**Interfaces:** The diagram component renders labeled static SVG and explanatory text.
A local script enhances that component through scoped data attributes, without changing
page content or requiring shared state. Hide Replay until enhancement is ready.

- [x] Draw the illustrative API → Queue → Worker/Retry diagram. Use copper for the normal
      path and verdigris plus labels for retry. Give the SVG an accessible title and description.
- [x] Animate API → Queue → Retry once on its first visible entry over about 1.9 seconds.
      End with a static retry indication. Add a keyboard-accessible Replay control and a concise
      completion announcement. Do not announce every animation frame.
- [x] Cancel the previous animation before replay or teardown. On reduced-motion activation
      cancel travel immediately and render the same explanatory end state.
- [x] Add 150ms hover feedback, a 260ms opening fade with at most 7px travel, and native
      smooth anchor scrolling. Apply none of these movements under reduced motion.
- [x] Exercise replay repeatedly, motion preference changes, keyboard controls and the
      static no-JavaScript version. Expected — no overlapping traces or hidden content.
- [x] Run formatting, Astro checks and build. Commit by changed paths with message
      `Add accessible request tracing and restrained motion`.

### Task 4 — End-to-end verification and handoff

- [x] Document where to replace the project/contact content and add real Experience.
- [x] Start the dev server in background mode. Verify the base homepage and a direct
      `#work` URL after refresh. Test keyboard navigation and disclosures in a real browser.
- [x] Verify all four target widths and 200% zoom, including expanded project details.
      Expected — no unintended horizontal scrolling, clipping or overlapping controls.
- [x] Check text contrast against the actual surface colors, with at least 4.5:1 for prose.
      Ensure labels and focus do not depend on color alone.
- [x] Run `npm run format:check`, `npm run check`, `npm run build` and `git diff --check`.
      Expected — all pass. Inspect output for theme leftovers and verify base-aware asset URLs.
- [x] Record tested behavior and remaining placeholder content in the handoff. Commit
      documentation/final corrections by changed paths. Report branch and commit without pushing.

## Checkpoint 1 verification record

Implemented the approved hero and Copperplate foundation with local font packages.
The hero uses two equal columns at 1260px and 820px and one column at 390px and 320px.
Browser checks found no horizontal overflow. Keyboard navigation revealed the skip link
and moved focus into main content. The Work fragment remained valid after refresh.
Fallback font declarations were reviewed. Formatting, Astro checks and the static build
passed. A separate read-only review found no material defects; its arrowhead color
observation was corrected to use copper explicitly.

The diagram is a static illustrative scaffold for checkpoint 3. Other sections currently
contain their planned headings as required by checkpoint 1. Their content, conditional
Experience architecture, contact placeholders and trace behavior belong to later tasks.

## Checkpoint 2 review status

About, Expertise, the illustrative project and pending contacts are implemented.
The native disclosure changes its visible label without JavaScript. The empty Experience
collection renders no section or navigation entry. A temporary entry and a long unbroken
project title were tested at 320px, then removed. Desktop/tablet split and phone stacking
were checked with the details expanded. The production page was also tested in the
browser with zero scripts; Enter opened the disclosure and changed its label to
Close case study. Final formatting, Astro checks and the build passed. A separate
read-only review found no concrete issues.

The user approved Checkpoint 2 and the red-to-orange Copperplate refinement after
reviewing the implementation preview. The content and palette are ready to commit.
Checkpoint 3 is authorized, with a review pause required before checkpoint 4.

## Checkpoint 3 verification record

Implemented a single 1.9-second trace on first diagram visibility, a native Replay trace
button and a polite completion status. Reduced motion immediately stops travel and
uses the static end state. CSS hover transitions last 150ms and the case study opening
fade lasts 260ms with 7px travel, all gated by the motion preference.

The independent source review found no blocking defects and identified a lifecycle test
gap. A new browser check reproduced autoplay on reconnection. Moving the started flag
to the component instance fixed it. All seven Firefox browser checks now pass, including
keyboard replay, rapid restarts, live and initial reduced motion, first-visible mobile
playback, 320px controls, teardown cleanup, reconnection and no-JavaScript reading.
Formatting, Astro checks and the production build pass.

Checkpoint 2 was committed as `1320283`. Checkpoint 3 is complete for user review.
Checkpoint 4 remains pending and must wait for that review.

## Checkpoint 4 verification record

Completed the local production verification and documented results in `docs/handoff.md`.
The new reusable portfolio check covers four widths, expanded details, loaded fonts,
keyboard focus, direct fragments, pending contacts, hidden Experience and text contrast.
All seven Trace scenarios passed again. Production assets resolve under the repository base.
The 200% reflow check used a 630×450 CSS viewport at 2× density; native zoom automation
was unavailable. No approved design or content changes were needed.

The user approved checkpoint 3 and authorized this verification. Final local documentation
and test changes are ready to commit. Push and deployment require the user's next review.
