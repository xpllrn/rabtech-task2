// Skip link helper. The link itself lives in index.html as the first
// focusable element, so keyboard users reach it first. This only makes sure
// it moves focus to the main landmark when activated.
export function renderSkipLink() {
  const link = document.querySelector(".skip-link");
  if (!link) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    if (!main) return;
    main.setAttribute("tabindex", "-1");
    main.focus();
    main.removeAttribute("tabindex");
  });
}
