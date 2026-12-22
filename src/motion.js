import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* Page-wide motion, set up once after the first render. Nothing here runs under reduced motion.
   - Lenis: the wheel glides instead of stepping, and the dock's anchor links glide to their section.
   - The hero photo drifts a few pixels with the pointer (a translate only, no tilt).
   - Primary buttons lean a little towards the pointer and settle back when it leaves. */

export function startMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, anchors: { offset: 0, duration: 1.1 } });
  window.__lenis = lenis;
  const frame = (t) => { lenis.raf(t); requestAnimationFrame(frame); };
  requestAnimationFrame(frame);

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine) return;

  const photo = document.querySelector(".me__photo");
  if (photo) {
    let raf = 0, tx = 0, ty = 0;
    const apply = () => { raf = 0; photo.style.setProperty("--px", `${tx}px`); photo.style.setProperty("--py", `${ty}px`); };
    window.addEventListener("pointermove", (e) => {
      if (window.scrollY > window.innerHeight) return;
      tx = ((e.clientX / window.innerWidth) - 0.5) * 18;
      ty = ((e.clientY / window.innerHeight) - 0.5) * 14;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
  }

  document.querySelectorAll(".btn--primary, .cta-band__primary").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * 8}px`);
      b.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * 6}px`);
    });
    b.addEventListener("pointerleave", () => { b.style.setProperty("--mx", "0px"); b.style.setProperty("--my", "0px"); });
  });
}
