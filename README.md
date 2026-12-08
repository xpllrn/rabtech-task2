# RabTech Academy — Task 2

Accessibility Baseline and Repository Architecture Audit, for https://bloob.lol.

## What is in this repo

- `docs/audit-report.md` — the audit: Lighthouse scores, the keyboard pass,
  and the 5 issues with evidence and fixes.
- `docs/audit-worksheet.csv` — the 5 issues in the official worksheet format.
- `docs/architecture.md` — the monorepo layout and how it maps to the audit.
- `docs/lighthouse-report.html` — the full Lighthouse report from the audit run.
- `docs/screenshots/` — evidence screenshots.
- `client/` — accessible front-end starter (semantic HTML, skip link, fixed
  star rating, cookie dialog placed early in the DOM).
- `server/` — small Node API starter.
- `tests/` — axe-core accessibility tests.

## Audit result (8 December 2026)

Lighthouse on https://bloob.lol: Performance 32, Accessibility 96,
Best Practices 81, SEO 100. One automated accessibility failure
(`aria-prohibited-attr` on the review star ratings). Five issues in total,
listed in `docs/audit-worksheet.csv`.

## Run it

```bash
npm install
npm run dev     # client on 5173, server on 3000
npm test        # accessibility tests
```

## Submit

Push this repo to GitHub and submit the repo link as the Task 2 deliverable.
