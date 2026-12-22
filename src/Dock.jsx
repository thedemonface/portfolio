import { useEffect, useLayoutEffect, useRef, useState } from "react";

/* The dock: a floating pill like an app's tab bar. On a computer it sits at the top; on a phone it
   moves to the bottom, under the thumb, with the email button raised in the middle. A light pill
   slides to the part of the page you are reading. */

const I = {
  home: <path d="M3.5 10.2 12 3.5l8.5 6.7V20a.5.5 0 0 1-.5.5h-5.2v-6h-5.6v6H4a.5.5 0 0 1-.5-.5z" />,
  built: <><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><path d="M17 13.5v7M13.5 17h7" /></>,
  led: <><path d="M5 20.5V4.5" /><path d="M5 5h11.5l-2.4 3.8 2.4 3.8H5" /></>,
  how: <><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" /><path d="m12 8.2 1.3 2.5 2.5 1.3-2.5 1.3L12 15.8l-1.3-2.5L8.2 12l2.5-1.3z" /></>,
  career: <><rect x="3.5" y="7.5" width="17" height="12" rx="2.5" /><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3.5 12.5h17" /></>,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="m4.5 7 7.5 6 7.5-6" /></>,
};
const Svg = ({ k }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{I[k]}</svg>
);

const ITEMS = [
  { id: "home", label: "Home", href: "#top", icon: "home" },
  { id: "exp", label: "Experience", href: "#experience", icon: "career" },
  { id: "built", label: "Built", href: "#moto-os", icon: "built" },
  { id: "led", label: "Led", href: "#kicksnap", icon: "led" },
  { id: "skills", label: "Skills", href: "#skills", icon: "how" },
];

/* which dock item each section lights */
const OWNER = {
  hero: "home", experience: "exp", "moto-os": "built", molo: "built", yatrik: "built",
  kicksnap: "led", rainyday: "led", ennoa: "led", skills: "skills", contact: "skills",
};

export default function Dock({ email, action }) {
  const [active, setActive] = useState("home");
  const [lifted, setLifted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef(null);
  const hold = useRef(0);
  const list = useRef(null);
  const [pill, setPill] = useState(null);

  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.intersectionRatio));
        let best = null, ratio = 0;
        seen.forEach((r, id) => { if (r > ratio) { ratio = r; best = id; } });
        if (best && OWNER[best]) setActive(OWNER[best]);
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.7, 0.9], rootMargin: "-30% 0px -40% 0px" }
    );
    document.querySelectorAll("main > section[id], footer#contact").forEach((s) => io.observe(s));
    // once a frame at most: the reading line, the lifted shadow, and hide on the way down, back on the way up
    let last = window.scrollY, raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
      setLifted(y > 24);
      if (y < 120) { setHidden(false); last = y; return; }
      const dy = y - last;
      if (Math.abs(dy) < 8) return;
      last = y;
      if (performance.now() < hold.current) return;
      setHidden(dy > 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const place = () => {
    const ul = list.current;
    const a = ul && ul.querySelector(`[data-id="${active}"]`);
    if (!a) return;
    const next = { x: a.offsetLeft, w: a.offsetWidth, y: a.offsetTop, h: a.offsetHeight };
    // only a real change re-renders: a fresh object every time looped the dock forever and froze the page
    setPill((p) => (p && p.x === next.x && p.w === next.w && p.y === next.y && p.h === next.h ? p : next));
  };
  const placeRef = useRef(place);
  placeRef.current = place;
  useLayoutEffect(place, [active]);
  useEffect(() => {
    const on = () => placeRef.current();
    window.addEventListener("resize", on);
    if (document.fonts) document.fonts.ready.then(on);
    return () => window.removeEventListener("resize", on);
  }, []);

  return (
    <header
      className={`dock${lifted ? " is-lifted" : ""}${hidden ? " is-hidden" : ""}`}
      onFocus={() => setHidden(false)}
      onClick={() => { hold.current = performance.now() + 1600; setHidden(false); }}
    >
      <a className="skip-link" href="#hero">Skip to content</a>
      <div className="dock__bar" ref={bar}>
        <a className="dock__brand" href="#top" aria-label="Abhishek Shukla, back to the top">
          <span className="dock__avatar"><img src="/images/abhishek-w400.jpg" width="400" height="400" alt="" /></span>
          <span className="dock__name">Abhishek</span>
        </a>
        <nav className="dock__nav" aria-label="Main">
          <ul ref={list}>
            {pill && <li className="dock__pill" aria-hidden="true" style={{ "--x": `${pill.x}px`, "--w": `${pill.w}px`, "--y": `${pill.y}px`, "--h": `${pill.h}px` }}></li>}
            {ITEMS.map((it) => (
              <li key={it.id} className={`dock__li dock__li--${it.id}`}>
                <a data-id={it.id} href={it.href} className={`dock__item${active === it.id ? " is-on" : ""}`} aria-current={active === it.id ? "true" : undefined}>
                  <Svg k={it.icon} />
                  <span>{it.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="dock__cta btn btn--primary" href={email}>
          <Svg k="mail" />
          <span>{action}</span>
        </a>
      </div>
    </header>
  );
}
