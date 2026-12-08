# Accessibility Baseline and Repository Architecture Audit

Site audited: https://bloob.lol
Date: 8 December 2026
Auditor: Student (RabTech Academy, Full Stack Web Development Internship, Task 2)
Method: Lighthouse 12 (Chrome, desktop, 1440 x 900) + axe-core 4 + a keyboard-only Tab pass in Chrome + a manual check of the page structure.

## Lighthouse scores

| Category | Score |
| --- | --- |
| Performance | 32 |
| Accessibility | 96 |
| Best Practices | 81 |
| SEO | 100 |

The full Lighthouse HTML report is in this folder: `lighthouse-report.html`.

### Key performance numbers

- First Contentful Paint: 3.4 s
- Largest Contentful Paint: 7.9 s
- Total Blocking Time: 2,630 ms
- Speed Index: 10.4 s
- Time to Interactive: 11.7 s
- Total page weight: 7,877 KiB (about 7.9 MB)
- Unused JavaScript: 181 KiB
- Image delivery waste: 5,615 KiB (about 5.6 MB). One GIF alone is 5.2 MB.
- JavaScript boot-up time: 7.4 s. Main-thread work: 19.3 s.
- Server response time: 850 ms for the root document.

### Accessibility checks

Lighthouse found one automated accessibility failure: `aria-prohibited-attr`.
axe-core found the same failure (impact: serious, 6 nodes) and 23 passes.
axe-core could not auto-check colour contrast on 6 nodes (marked incomplete).
All other automated checks passed: document title, `lang` attribute, image alt text,
button and link names, heading order, landmarks, form labels, viewport, and valid ARIA.

## What the site is

Bloob.lol is a single-page app. The server sends an almost empty HTML shell
(`<div id="app">`). All content is drawn by a 429 KB JavaScript bundle after it
loads, plus a call to `/api/v2/landing`. There is no server-side rendering.
That is why the page is slow to show content (see issue WEB-004).

The landing page has one H1 ("bloob"), four H2 sections, a `main` landmark,
a `nav` landmark, and a `footer` landmark. There are 7 links and 2 buttons
(the cookie Accept and Decline buttons) on the landing page. There are no form
inputs on the landing page. The editor sits behind the "Continue with Discord"
login, so it was not audited.

## Keyboard-only pass

Method: pressed Tab from the top of the page and recorded each focused element,
its visible focus style, and whether focus ever got stuck.

Result: 9 tab stops, no keyboard trap, every interactive element is reachable.
The focus indicator is the browser default 1 px outline plus a Tailwind ring
shadow, and it is visible on each stop.

Tab order (in order):

1. "Continue with Discord" (hero, links to /login)
2. "Continue with Discord" (bottom call to action, links to /login)
3. "Support" (links to discord.gg/bloob)
4. "Support" (footer nav, links to discord.gg/bloob)
5. "Privacy" (footer nav, links to /privacy)
6. "Terms" (footer nav, links to /terms)
7. "Privacy" (inside the cookie banner text, links to /privacy)
8. "Decline" (cookie banner button)
9. "Accept" (cookie banner button)

Findings from the pass:

- Three links appear twice with the same text and the same destination
  (see issue WEB-003).
- The cookie banner buttons are last in the tab order even though the banner
  is the first thing a user sees (see issue WEB-005).
- There is no skip link, so a keyboard user must tab through every link
  before reaching the main content (see issue WEB-002).
- No positive `tabindex` values. No clickable `div` or `span` without a role.
  No focus trap was found.

## The 5 issues

### WEB-001: Star ratings use aria-label on a plain div (High, P1)

- Page or component: Reviews section, each review card header (`.etoiles`).
- WCAG: 4.1.2 Name, Role, Value and 1.3.1 Info and Relationships.
- Evidence: Lighthouse `aria-prohibited-attr` fails, score 0. axe-core
  `aria-prohibited-attr`, impact serious, 6 nodes. The code is
  `<div class="etoiles" aria-label="5 out of 5 stars">` with five SVG stars
  inside. The div has no `role`, so a screen reader ignores the `aria-label`
  and the "5 out of 5 stars" information is lost.
  Screenshot: `screenshots/02-reviews-star-ratings.png`.
- User impact: a screen reader user hears nothing about the star rating on
  any of the six review cards. They miss the rating that sighted users see.
- Fix: add `role="img"` to the div, so the label is read. One line:
  `<div class="etoiles" role="img" aria-label="5 out of 5 stars">`.
  Or put the text in a visually hidden span inside the div.

### WEB-002: No skip link (Medium, P1)

- Page or component: Whole site, top of the page.
- WCAG: 2.4.1 Bypass Blocks.
- Evidence: no element matches a skip link. The first tab stop is the hero
  "Continue with Discord" link. A keyboard user must press Tab 9 times to
  get through the page links before reaching the main content.
- User impact: keyboard users and screen reader users cannot jump past the
  repeated links. Every page visit starts with the same long tab walk.
- Fix: add a "Skip to main content" link as the first focusable element on
  the page, pointing to the `main` landmark (`#main`). Show it only when
  it has keyboard focus. This is a standard 10-line fix.

### WEB-003: Three links appear twice (Medium, P2)

- Page or component: Header and footer, plus the bottom call to action.
- WCAG: 2.4.4 Link Purpose (In Context).
- Evidence: the keyboard pass found 9 tab stops for only 6 unique
  destinations. "Continue with Discord" appears twice (hero and bottom call
  to action, both to /login). "Support" appears twice (page section and
  footer nav, both to discord.gg/bloob). "Privacy" appears twice (footer nav
  and cookie banner text, both to /privacy). All three pairs are visible and
  focusable at the same time.
- User impact: keyboard users press Tab three extra times for no new
  destination. It is slow and confusing, because the same link name leads
  to the same place twice.
- Fix: keep one copy of each link in the tab order. For the duplicate, add
  `aria-hidden="true"` and `tabindex="-1"`, or remove the duplicate link
  and keep one. Do not change the visual design.

### WEB-004: Page is slow because it only renders in the browser (High, P0)

- Page or component: Whole site, landing page load.
- WCAG: not a WCAG rule. This is an architecture issue. It still blocks
  users, because a slow page hurts everyone, and it hurts low-end devices
  and slow networks the most.
- Evidence: Lighthouse Performance 32. Largest Contentful Paint 7.9 s.
  Time to Interactive 11.7 s. Total Blocking Time 2,630 ms. Total page
  weight 7,877 KiB. The server sends an empty shell (`<div id="app">`),
  so nothing shows until the 429 KB JavaScript bundle downloads, runs, and
  calls `/api/v2/landing`. One GIF in the preview section is 5,214,617
  bytes (5.2 MB) and wastes 4,953,886 bytes. Lighthouse says to use a
  video format instead of a GIF for animated content.
- User impact: on a slow connection or a cheap phone, the page takes about
  8 seconds to show its main content and about 12 seconds before it
  responds to input. Many users leave before that.
- Fix: prerender or server-render the landing page so the HTML already has
  the content. Convert the 5.2 MB GIF to a video file (MP4 or WebM) or a
  still image. Split the JavaScript bundle so the landing page loads only
  what it needs. This is the highest priority fix.

### WEB-005: Cookie banner is last in the tab order (Medium, P2)

- Page or component: Cookie consent banner (`.bc-box`), bottom left.
- WCAG: 2.4.3 Focus Order.
- Evidence: the banner is a fixed box at the bottom left of the screen and
  appears as soon as the page loads. But its buttons, Decline and Accept,
  are tab stops 8 and 9 of 9. A keyboard user must tab through the whole
  page before they can dismiss it. The banner itself is labelled correctly
  (`role="dialog"`, `aria-label="Cookies"`), so the only problem is the
  order. Screenshot: `screenshots/01-homepage-hero.png`.
- User impact: keyboard users see the banner covering part of the screen but
  cannot reach its buttons until they have tabbed through everything else.
- Fix: move the banner earlier in the DOM, or move keyboard focus to it
  when it first appears. Keep the `role="dialog"` and the label.

## What is already good

- One H1, then H2s in order. No skipped heading levels.
- `main`, `nav`, and `footer` landmarks are present.
- `lang="en"` and a clear page title ("Bloob presence").
- All buttons and links have names. No image is missing alt text.
- No positive `tabindex`. No clickable `div` pretending to be a button.
- No keyboard trap. Focus is visible on every stop.
- SEO score is 100. Meta description and Open Graph tags are present.
- The cookie dialog has `role="dialog"` and an `aria-label`.

## How to re-run this audit

1. Open https://bloob.lol in Chrome.
2. Open DevTools, run Lighthouse, check Accessibility, Performance,
   Best Practices, and SEO.
3. Run axe-core (browser extension or the axe DevTools panel) and compare
   with the Lighthouse result.
4. Reload the page, press Tab from the top, and write down each focused
   element in order. Check that focus is visible and that nothing traps it.
5. Record the results in `docs/audit-worksheet.csv`.

## Files in this folder

- `audit-report.md` — this report.
- `audit-worksheet.csv` — the 5 issues in the official worksheet format.
- `architecture.md` — the monorepo layout and how it maps to the audit.
- `lighthouse-report.html` — the full Lighthouse report from this run.
- `screenshots/` — screenshots taken during the audit.
