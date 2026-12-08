# Architecture

This is the project foundation built from the bloob.lol audit. It is a
monorepo. The client is a static, accessible front end. The server is a small
API. The docs hold the audit. The tests check accessibility on every run.

## Tree

```
rabtech-task2/
├── README.md                  # how to run everything
├── package.json               # workspaces: client, server
├── .gitignore
├── client/                    # front end (static, no framework needed)
│   ├── package.json           # vite + axe-core (dev)
│   ├── index.html             # semantic HTML5 shell: skip link, header, nav,
│   │                          # main, footer. Fixes WEB-002.
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── main.js            # mounts components, wires the cookie dialog
│       ├── styles.css         # visible focus styles, skip link styles
│       └── components/
│           ├── SkipLink.js    # skip to main content link. Fixes WEB-002.
│           ├── StarRating.js  # star rating with role="img". Fixes WEB-001.
│           └── CookieDialog.js# cookie banner with role="dialog", placed
│                              # early in the DOM. Fixes WEB-005.
├── server/                    # back end (Node, no framework needed)
│   ├── package.json
│   └── src/
│       ├── index.js           # starts the server, serves client + /api
│       ├── routes/
│       │   └── health.js      # GET /api/health
│       └── middleware/
│           └── security.js    # basic headers
├── docs/
│   ├── audit-report.md        # the audit: scores, keyboard pass, 5 issues
│   ├── audit-worksheet.csv    # the 5 issues in the official worksheet format
│   ├── architecture.md        # this file
│   ├── lighthouse-report.html # full Lighthouse report from the audit run
│   └── screenshots/           # evidence screenshots
│       ├── 01-homepage-hero.png
│       ├── 02-reviews-star-ratings.png
│       ├── 03-footer-duplicate-links.png
│       └── 04-keyboard-focus.png
└── tests/
    ├── README.md
    └── a11y.test.js           # axe-core checks: no aria-prohibited-attr,
                               # skip link present, no duplicate tab stops
```

## How the audit maps to the code

| Audit issue | Where it is fixed in this skeleton |
| --- | --- |
| WEB-001 star rating `aria-label` on a plain div | `client/src/components/StarRating.js` uses `role="img"` |
| WEB-002 no skip link | `client/src/components/SkipLink.js` + `client/index.html` |
| WEB-003 duplicate links | `client/index.html` has each link once; the footer reuses the same nav and the duplicates are removed |
| WEB-004 slow client-only render | `client/index.html` ships real content in the HTML (no empty shell). The server can prerender it. Images are sized and lazy-loaded |
| WEB-005 cookie banner last in tab order | `client/src/components/CookieDialog.js` is placed right after the skip link, with `role="dialog"` |

## How to run

```bash
npm install          # installs client and server workspaces
npm run dev          # starts the client (port 5173) and the server (port 3000)
npm test             # runs the accessibility tests in tests/
```

## How to add a page

1. Add a route in `server/src/routes/`.
2. Add the page markup in `client/index.html` (or a new HTML file under
   `client/`). Use one `h1` per page, then `h2` sections in order.
3. Add a test in `tests/` that runs axe-core on the new page.

## Rules for new code

- One `h1` per page. Headings go in order, never skip a level.
- Every interactive element is a real `button`, `a`, `input`, or `select`.
  Never use a clickable `div`.
- Every image has an `alt` attribute. Decorative images use `alt=""`.
- Every form input has a `label`.
- Never use `aria-label` on a plain `div` or `span`. Give the element a
  role first, or use a visually hidden text node.
- The skip link is the first focusable element on every page.
- No link or button appears twice with the same destination.
- Focus must always be visible. Never set `outline: none` without a
  replacement focus style.
