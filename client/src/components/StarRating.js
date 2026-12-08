// Star rating that screen readers can read. Fixes WEB-001.
//
// The bug on bloob.lol was aria-label on a plain div with no role, which
// screen readers ignore. The fix is role="img": the div becomes an image
// in the accessibility tree, and the label is read out.
export function renderStarRating(slot, stars = 5) {
  if (!slot) return;
  const el = document.createElement("div");
  el.className = "stars";
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", `${stars} out of 5 stars`);
  for (let i = 0; i < stars; i++) {
    const star = document.createElement("span");
    star.setAttribute("aria-hidden", "true");
    star.textContent = "★";
    el.appendChild(star);
  }
  slot.appendChild(el);
}
