import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";

import App from "./App.jsx";

// Render synchronously: the design kit's modules (system.js, motion.js, layout.js) load right after this
// one in index.html and wire up the nav, hovers, fragments and moments on the DOM they find.
// screens rise in as their section arrives; never under reduced motion, so nothing starts hidden there
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.classList.add("js-reveal");

const root = createRoot(document.getElementById("root"));
flushSync(() => root.render(<App />));
