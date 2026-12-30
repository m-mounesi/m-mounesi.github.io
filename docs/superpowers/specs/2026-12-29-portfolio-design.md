# Mounesi portfolio design

Stage 2 records the design for an English, single-page backend engineering portfolio.
The Astro homepage stays blank until implementation.

## Purpose

Recruiters should quickly identify the engineer's role and strongest work.
Engineering managers, technical leads, peers and collaborators should be able to
follow a decision from the problem through constraints, alternatives and consequences.
Give projects more space than lists of tools.

## Approaches and decisions

- **Hybrid projects.** Short previews let visitors scan work quickly. Expandable
  case studies keep engineering detail available without requiring a second page.
  A gallery alone gives little evidence of judgment. Full articles by default make scanning slow.
- **Systems.** Keep the precise typography, thin rules, numbered sections and architecture
  diagrams. The editorial and graphic alternatives put more emphasis on expressive type
  and illustration. Systems gives the diagrams a practical role in explaining the work.
- **Copperplate.** Deep petrol surfaces, warm ivory type and copper lines evoke technical
  drawings. Verdigris highlights a particular path through a system. This pairing gives
  the page more warmth than Titanium and a quieter hierarchy than Foundry.
- **Responsive split.** Pair the introduction with the diagram on desktop and tablet
  so selected work appears sooner. Stack them in reading order on phones for legibility.
- **Trace.** A short replayable sequence explains how a request moves through the system.
  Keep the static end state as the reduced-motion version.

## Page and interactions

Use one static Astro page at the configured GitHub Pages base, `/mounesi.github.io/`.
Use native fragment links for Work, About and Contact so browser history, refresh and
direct links work without a client router. Keep local assets compatible with this base.

1. **Profile.** Show the public name, Backend Engineer heading and a concise statement
   of engineering focus. Pair it with a labeled SVG diagram from the featured project.
2. **Selected work.** Lead with the project behind the diagram. Each preview includes
   a title, concrete problem and relevant stack. Use native details and summary controls
   labeled Read case study and Close case study. Keep expansion inline, keyboard accessible
   and independent per project. Explain constraints, individual contribution, architecture,
   decision, trade-off and verified outcome. Include public source or demo links when available.
3. **About and expertise.** Describe engineering priorities in plain language. Group
   Python, Django and FastAPI by their use in REST APIs, backend architecture and database
   design. Avoid skill ratings. Include experience before contact when verified roles exist.
4. **Contact.** Offer direct links to approved professional channels. No backend required.

## Visual specification

| Role      | Hex     | Use                                    |
| --------- | ------- | -------------------------------------- |
| Canvas    | #071C20 | Page                                   |
| Surface   | #102C30 | Diagram background                     |
| Raised    | #193D40 | Nodes and expanded details             |
| Primary   | #F3EEE1 | Headings and name                      |
| Secondary | #B0C8C5 | Prose and metadata                     |
| Border    | #497073 | Section dividers and grid              |
| Copper    | #F09B74 | Role emphasis, actions and normal flow |
| Verdigris | #87D3C4 | Labels, focus and traced route         |

### Approved Checkpoint 2 palette refinement

The user requested richer red and burnt-orange tones without changing the Systems
layout, fonts or approved content. The user approved the implementation and this accent range after reviewing the live
page. These accents supersede the original copper accent above; the other palette
values remain unchanged.

| Role         | Hex     | Use                                              |
| ------------ | ------- | ------------------------------------------------ |
| Red copper   | #DF7563 | Hero emphasis, action text, normal diagram paths |
| Light copper | #ED9581 | Small labels on petrol and raised surfaces       |
| Deep oxide   | #87372F | Project placeholder background with ivory text   |
| Burnt orange | #BC573E | Project top rule, decorative accents             |

Canvas, surface, raised surface, ivory, secondary text, borders and verdigris keep their
approved values. Red copper against canvas measures 5.74:1; light copper against the
raised surface measures 5.17:1; ivory on deep oxide measures 6.93:1. Deeper colors are
reserved for backgrounds and decorative rules, with light text for readability.

Use the preview defaults of Ubuntu Sans for headings and body, Ubuntu Mono for labels
and diagram text, with system fallbacks. Start with a 16px minimum body size, 1.55 line
height, short paragraphs and a maximum content width of 1200px. Use two equal columns
above 740px and one column at or below 740px. Keep the introduction first in the DOM.
On mobile stack decision and trade-off text too. Keep diagrams readable at narrow widths.

Use 150ms hover feedback and a 260ms fade with up to 7px vertical travel for opening
a case study. Play the trace once on initial view over about 1.9 seconds. Provide Replay
and allow restart without overlapping runs. Show a text explanation and a labeled end
state so the diagram never depends on motion or color alone. No looping effects.
With reduced motion, skip travel, transitions and smooth scrolling. Preserve navigation,
case studies and diagram meaning without JavaScript.

## Approved Stage 3 content

### Profile

- Name — Mohammad Reza Mounesi.
- Main heading — Backend Engineer.
- Introduction — Backend engineering focused on reliable APIs, clear architecture and
  maintainable systems. Technical decisions guided by requirements, constraints and trade-offs.
- Actions — View selected work and Get in touch, linking to the work and contact sections.
- Voice — Concise, neutral professional statements without first-person claims, slogans
  or exaggerated outcomes.

### About

Present four engineering principles with these descriptions.

- **Problem-solving.** Understand the requirements, the underlying problem and its
  constraints before choosing technologies or designing a solution.
- **Systems thinking.** Consider how components interact, how data moves between them
  and how those relationships shape system behavior.
- **Engineering quality.** Prioritize maintainability and testability, making
  architectural trade-offs explicit as requirements and systems evolve.
- **Intelligent AI Adoption.** Use AI tools and coding agents strategically to accelerate
  development. Apply engineering judgment to evaluate their output, verify code quality
  and retain responsibility for technical decisions.

### Expertise

- **Backend Development** — Python applications and services with Django and FastAPI.
- **API Engineering** — REST API design and implementation.
- **Systems and Data** — Backend architecture, database design and data flow.

Use three compact groups, without proficiency ratings or a long list of technologies.

### Deferred information

The user explicitly approved project and contact placeholders for the initial build.
This supersedes the earlier requirement to obtain real project and contact details first.
Use an illustrative webhook delivery project labeled Placeholder — case study coming soon.
Label the diagram as illustrative too. Any example design decisions explain a hypothetical
service, without implying completed work, employment, client outcomes or measured results.
Keep all replaceable copy together in a content module.

Show Email, GitHub and LinkedIn as plain text with a Links coming soon explanation until
real destinations are supplied. Do not invent addresses, use href="#", or copy the repository
remote into the professional contact links. The hero contact action still reaches this section.

Keep Experience in the content architecture as an empty collection that can be filled later.
Render neither its section nor its navigation entry while it is empty.

## Acceptance

- Check the split at 1260px and 820px and the stack at 390px and 320px.
- Test fragment links, keyboard focus, disclosure controls, replay, reduced motion and
  JavaScript-disabled reading. Check for clipping and verify text contrast of at least 4.5:1.
- Run formatting, Astro checks and the static build. Verify the project base locally.
  Publishing and repository settings are separate from this design checkpoint.
