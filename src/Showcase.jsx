import { useEffect, useRef, useState } from "react";

/* Shared pieces for the product sections: a phone gallery that turns on its own (click or swipe to pick a
   screen), and a desktop browser that steps through an app's pages. Every loop stops under reduced motion,
   off screen, while the pointer rests on it, and for good once the visitor picks something. */

export const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useInView = (ref, threshold = 0.3) => {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
};

/* steps i through n every ms while `on`; pick(i) jumps there and ends the auto run */
export const useCycle = (n, ms, on) => {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || !on || reduced()) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [auto, on, n, ms]);
  const pick = (x) => { setAuto(false); setI(((x % n) + n) % n); };
  return [i, pick, auto];
};

/* one phone screen; `bare` screenshots already carry their own phone frame */
export const Phone = ({ src, w, h, alt, bare = false, eager = false }) => (
  <div className={`device${bare ? " device--bare" : ""}`}>
    <img src={src} width={w} height={h} alt={alt} loading={eager ? "eager" : "lazy"} draggable="false" />
  </div>
);

/* The phone gallery: the picked screen stands in the middle, two on each side lean back behind it. It turns
   every few seconds while on screen; a click on any phone or dot, or a swipe, brings that one to the middle. */
export const Gallery = ({ name, screens, bare = false, ms = 2800 }) => {
  const box = useRef(null);
  const seen = useInView(box, 0.35);
  const [rest, setRest] = useState(false);
  const n = screens.length;
  const [i, pick] = useCycle(n, ms, seen && !rest);
  const swipe = useRef(null);

  const down = (e) => { swipe.current = { x: e.clientX, y: e.clientY }; };
  const up = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) pick(i + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="gallery reveal" ref={box} onMouseEnter={() => setRest(true)} onMouseLeave={() => setRest(false)}>
      <div className="gallery__stage" role="group" aria-roledescription="carousel" aria-label={`${name} screens`} onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipe.current = null)}>
        {screens.map((s, k) => {
          let d = k - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const a = Math.abs(d);
          const on = d === 0;
          return (
            <button
              type="button"
              key={s.src}
              className={`gallery__item${on ? " is-on" : ""}${a > 2 ? " is-off" : ""}`}
              style={{ "--d": d, "--a": a }}
              tabIndex={a > 0 && a <= 2 ? 0 : -1}
              aria-hidden={a > 2 ? true : undefined}
              aria-label={on ? undefined : `Show ${name} screen ${k + 1}`}
              onClick={() => !on && pick(k)}
            >
              <Phone {...s} bare={bare} alt={on ? s.alt : ""} />
            </button>
          );
        })}
      </div>
      <div className="dots dots--ink" role="group" aria-label={`Pick a ${name} screen`}>
        {screens.map((s, k) => (
          <button key={s.src} type="button" aria-pressed={k === i} aria-label={`${name} screen ${k + 1}`} onClick={() => pick(k)}></button>
        ))}
      </div>
    </div>
  );
};

/* the address bar: on a phone only the path shows, so the line never runs past the bar */
const split = (url) => {
  const at = url.indexOf("/");
  if (at < 0) return url;
  return <><span className="browser__host">{url.slice(0, at)}</span>{url.slice(at)}</>;
};

/* a desktop browser that steps through an app's pages; the tabs under it pick one and end the run */
export const Browser = ({ name, pages, ms = 3600 }) => {
  const box = useRef(null);
  const seen = useInView(box, 0.35);
  const [i, pick, auto] = useCycle(pages.length, ms, seen);
  return (
    <div className="browser-box reveal" ref={box}>
      <div className="browser">
        <div className="browser__bar">
          <span className="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span className="browser__url" aria-hidden="true">{split(pages[i].url)}</span>
        </div>
        <div className="browser__view">
          {pages.map((p, k) => (
            <img
              key={p.key}
              className={k === i ? "on" : ""}
              src={p.src}
              width={p.w || 1280}
              height={p.h || 800}
              alt={k === i ? p.alt : ""}
              aria-hidden={k === i ? undefined : true}
              loading="lazy"
              draggable="false"
            />
          ))}
        </div>
      </div>
      <div className="browser-tabs" role="group" aria-label={`${name} pages`}>
        {pages.map((p, k) => (
          <button key={p.key} type="button" aria-pressed={k === i} className={k === i && auto ? "is-run" : ""} style={{ "--ms": `${ms}ms` }} onClick={() => pick(k)}>
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
};
