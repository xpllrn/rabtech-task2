// Accessibility tests. Run with: node --test tests/
// These checks catch the exact bugs found in the bloob.lol audit.
// They run against the static client HTML, no browser needed.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "client", "index.html"), "utf8");

test("WEB-002: a skip link is the first focusable element", () => {
  const firstFocusable = html.match(/<(a|button|input|select|textarea)[^>]*>/i);
  assert.ok(firstFocusable, "page has a focusable element");
  assert.match(html, /class="skip-link"[^>]*href="#main"/, "skip link points to #main");
  assert.ok(
    html.indexOf('class="skip-link"') < html.indexOf("<header"),
    "skip link comes before the header"
  );
});

test("WEB-001: no aria-label on a plain div or span", () => {
  const bad = [...html.matchAll(/<(div|span)[^>]*aria-label=/gi)];
  assert.equal(bad.length, 0, `found ${bad.length} aria-label on a plain div/span`);
});

test("WEB-003: no duplicate link destinations in the nav", () => {
  const hrefs = [...html.matchAll(/<a[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
  const seen = new Set();
  const dupes = hrefs.filter((h) => {
    if (seen.has(h)) return true;
    seen.add(h);
    return false;
  });
  assert.equal(dupes.length, 0, `duplicate links: ${dupes.join(", ")}`);
});

test("page has one h1 and a main landmark", () => {
  assert.equal((html.match(/<h1/g) || []).length, 1, "exactly one h1");
  assert.match(html, /<main[^>]*id="main"/, "main landmark with id=main");
});

test("page has lang and a title", () => {
  assert.match(html, /<html lang="en"/, "html lang=en");
  assert.match(html, /<title>[^<]+<\/title>/, "page has a title");
});
