# Tests

Run with `npm test` from the repo root.

- `a11y.test.js` — static checks that catch the exact bugs found in the
  bloob.lol audit: a skip link first (WEB-002), no `aria-label` on a plain
  div or span (WEB-001), no duplicate link destinations (WEB-003), one `h1`
  and a `main` landmark, `lang` and a page title.
- For a full check, run Lighthouse on the running client and compare the
  scores with `docs/audit-report.md`.
