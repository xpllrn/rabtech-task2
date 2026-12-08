// Cookie dialog. Fixes WEB-005.
//
// On bloob.lol the banner is labelled correctly (role="dialog") but it sits
// last in the tab order. Here it is placed right after the skip link, so
// keyboard users reach it early, and it keeps role="dialog" with a label.
export function renderCookieDialog(slot) {
  if (!slot) return;
  const box = document.createElement("div");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Cookies");
  box.innerHTML = `
    <p>We use cookies to keep you logged in. We never sell your data.</p>
    <button type="button" data-choice="decline">Decline</button>
    <button type="button" data-choice="accept">Accept</button>
  `;
  box.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => box.remove());
  });
  slot.appendChild(box);
}
