import { renderSkipLink } from "./components/SkipLink.js";
import { renderStarRating } from "./components/StarRating.js";
import { renderCookieDialog } from "./components/CookieDialog.js";

// Skip link is already in index.html as the first focusable element.
// These calls only wire up the components that need JavaScript.
renderSkipLink();
renderStarRating(document.getElementById("ratings"), 5);
renderCookieDialog(document.getElementById("cookie-slot"));
