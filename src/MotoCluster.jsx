import { useEffect, useRef, useState } from "react";

// Moto OS on the web: the TFT cluster as live HTML, drawn from the real Moto OS screens
// (public/images/projects/moto-os/cluster). A short ride plays on the map: speed, gear, the next turn
// and the song move once a second. The dock tabs switch the centre screen on a click.
// It holds still under reduced motion, on a phone and while paused, and runs only on screen.

const RIDE = [0, 6, 14, 22, 29, 35, 40, 44, 47, 48, 48, 46, 42, 35, 24, 12];
const SONG = { title: "O Mere Dil Ke Chain", artist: "Kishore Kumar, R. D. Burman", length: 276 };

const gearFor = (kmh) => (kmh < 1 ? "N" : kmh < 12 ? "1" : kmh < 24 ? "2" : kmh < 36 ? "3" : "4");
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const Icon = {
  nav: <svg viewBox="0 0 24 24"><path d="M12 3l7 18-7-4-7 4z" fill="currentColor" /></svg>,
  music: <svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6.5" cy="18" r="2.8" fill="currentColor" /><circle cx="17.5" cy="16" r="2.8" fill="currentColor" /></svg>,
  phone: <svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" /></svg>,
  gear: <svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.4 5-1.9-.3a6.9 6.9 0 0 1-.6 1.5l1.1 1.6-1.4 1.4-1.6-1.1a6.9 6.9 0 0 1-1.5.6l-.3 1.9h-2l-.3-1.9a6.9 6.9 0 0 1-1.5-.6l-1.6 1.1-1.4-1.4 1.1-1.6a6.9 6.9 0 0 1-.6-1.5l-1.9-.3v-2l1.9-.3c.1-.5.3-1 .6-1.5L5.6 7.3 7 5.9l1.6 1.1c.5-.3 1-.5 1.5-.6l.3-1.9h2l.3 1.9c.5.1 1 .3 1.5.6L15.8 5.9l1.4 1.4-1.1 1.6c.3.5.5 1 .6 1.5l1.9.3z" fill="currentColor" /></svg>,
  prev: <svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor" /></svg>,
  next: <svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z" fill="currentColor" /></svg>,
  pause: <svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>,
  play: <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>,
  up: <svg viewBox="0 0 24 24"><path d="M12 4l7 8h-4.5v8h-5v-8H5z" fill="currentColor" /></svg>,
  end: <svg viewBox="0 0 24 24"><path d="M5 9c4-3.5 10-3.5 14 0l-2.2 2.6-2.8-1.3v-2a9 9 0 0 0-4 0v2l-2.8 1.3z" fill="currentColor" /></svg>,
};

const TABS = [
  { id: "map", label: "Map", icon: Icon.nav },
  { id: "music", label: "Music", icon: Icon.music },
  { id: "phone", label: "Phone", icon: Icon.phone },
  { id: "settings", label: "Settings", icon: Icon.gear },
];

const MapScreen = ({ dist, eta, step }) => (
  <div className="mc-map">
    <svg className="mc-map__svg" viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="520" height="300" fill="#1b2430" />
      <g fill="#222d3b" stroke="#2c3a4c" strokeWidth="1.2">
        <path d="M20 30h110l-10 70H10z" /><path d="M160 20h120l-8 60H150z" /><path d="M320 25h170l-6 55H312z" />
        <path d="M30 130h90l-14 70H18z" /><path d="M300 120h90l-6 60h-92z" /><path d="M410 110h100v80H402z" />
        <path d="M40 230h120l-10 60H30z" /><path d="M330 220h160v70H322z" />
      </g>
      <g stroke="#34465c" strokeWidth="7" fill="none" strokeLinecap="round">
        <path d="M0 112 C160 100 360 108 520 96" /><path d="M0 214 C150 208 330 214 520 204" /><path d="M140 0 L120 300" />
      </g>
      <path d="M262 310 C258 250 252 200 250 150 S300 108 520 96" fill="none" stroke="#2f7df6" strokeWidth="11" strokeLinecap="round" />
      <path className="mc-flow" d="M262 310 C258 250 252 200 250 150 S300 108 520 96" fill="none" stroke="#cfe0ff" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 22" style={{ strokeDashoffset: step * 24 }} />
      <text x="330" y="88" className="mc-road">Achole Gaon Rd</text>
      <text x="300" y="196" className="mc-road">Shree Nageshwar Mandir Rd</text>
      <g transform={`translate(${255 - Math.min(step, 10) * 0.4} ${236 - Math.min(step, 10) * 8})`}>
        <ellipse cx="0" cy="0" rx="22" ry="12" fill="#2f7df6" opacity=".35" />
        <path d="M0 -10 L10 6 L0 2 L-10 6z" fill="#fff" />
      </g>
    </svg>
    <div className="mc-turn"><span className="mc-turn__arrow">{Icon.up}</span><b>{dist} m</b></div>
    <div className="mc-eta"><b>{eta}</b><span>Arrive 02:30</span></div>
    <span className="mc-google">Google</span>
  </div>
);

const MusicScreen = ({ pos, playing }) => (
  <div className="mc-music">
    <div className="mc-music__text">
      <b>{SONG.title}</b>
      <span>{SONG.artist}</span>
      <em>Spotify</em>
      <div className="mc-music__ctrl">{Icon.prev}<i>{playing ? Icon.pause : Icon.play}</i>{Icon.next}</div>
    </div>
    <img className="mc-music__art" src="/images/projects/moto-os/cluster/album.webp" alt="" width="200" height="200" />
    <div className="mc-music__bar"><span>{mmss(pos)}</span><i><s style={{ width: `${(pos / SONG.length) * 100}%` }} /></i><span>-{mmss(SONG.length - pos)}</span></div>
  </div>
);

const PhoneScreen = () => (
  <div className="mc-phone">
    <div className="mc-phone__tabs"><span>{Icon.phone} Phone</span><span>Contacts</span><span className="on">Recent</span><span>Keypad</span></div>
    <div className="mc-phone__call">
      <i>M</i><b>MOM</b><span>Incoming call</span>
      <div className="mc-phone__btns"><em className="no">{Icon.end}</em><em className="yes">{Icon.phone}</em></div>
    </div>
  </div>
);

const SettingsScreen = () => (
  <div className="mc-settings">
    <b>Settings</b>
    <p><span>Phone</span><em>Connected over Wi-Fi</em></p>
    <p><span>Navigation</span><em>Google Maps</em></p>
    <p><span>Units</span><em>km/h</em></p>
    <p><span>Theme</span><em>Night</em></p>
  </div>
);

export default function MotoCluster() {
  const root = useRef(null);
  const [tab, setTab] = useState("map");
  const [t, setT] = useState(6);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 639px)");
    const nq = window.matchMedia("(max-width: 639px)");
    const set = () => { setStill(mq.matches); setNarrow(nq.matches); };
    set();
    mq.addEventListener("change", set);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => { mq.removeEventListener("change", set); io.disconnect(); };
  }, []);

  const running = !still && !paused && onScreen;
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  // the ride tours the four screens on its own, one every 6 s, until the rider taps a tab
  useEffect(() => {
    if (picked || t === 6 || t % 6 !== 0) return;
    setTab((cur) => TABS[(TABS.findIndex((x) => x.id === cur) + 1) % TABS.length].id);
  }, [t, picked]);

  const step = t % RIDE.length;
  const kmh = RIDE[step];
  const dist = Math.max(15, 410 - step * 25);
  const km = 194 - Math.floor(t / 40);
  const eta = `4h ${22 - Math.floor(t / 60) % 20}m · ${km} km`;
  const pos = 77 + (t % 180);

  const side1 = tab === "map"
    ? <div className="mc-card mc-mini-music"><img src="/images/projects/moto-os/cluster/album.webp" alt="" width="200" height="200" /><b>{SONG.title}</b><span>Kishore Kumar</span><div className="mc-music__ctrl">{Icon.prev}<i>{Icon.pause}</i>{Icon.next}</div></div>
    : <div className="mc-card mc-mini-nav"><i>{Icon.nav}</i><b>Head north on Shree Nageshwar Rd</b><span>{dist} m</span></div>;
  const side2 = tab === "phone"
    ? <div className="mc-card mc-mini-music"><img src="/images/projects/moto-os/cluster/album.webp" alt="" width="200" height="200" /><b>{SONG.title}</b><span>Kishore Kumar</span><div className="mc-music__ctrl">{Icon.prev}<i>{Icon.pause}</i>{Icon.next}</div></div>
    : tab === "music"
      ? <div className="mc-card mc-mini-call"><i>B</i><span>Incoming call</span><b>Badi Mummy</b><div className="mc-phone__btns"><em className="no">{Icon.end}</em><em className="yes">{Icon.phone}</em></div></div>
      : <div className="mc-card mc-mini-dial"><i>{Icon.phone}</i><b>Phone</b><span>Ready to dial</span></div>;

  return (
    <div className="ui ui-cluster mc" ref={root}>
      <div className="mc-side">{side1}{side2}</div>
      <div className="mc-main" aria-live="off">
        {tab === "map" && <MapScreen dist={dist} eta={eta} step={step} />}
        {tab === "music" && <MusicScreen pos={pos} playing />}
        {tab === "phone" && <PhoneScreen />}
        {tab === "settings" && <SettingsScreen />}
      </div>
      <div className="mc-gauge">
        <div className="mc-warn"><span className="a">ABS</span><span className="b">●</span><span className="c">⚡</span><span className="d">▭</span></div>
        <div className="mc-speed"><b>{kmh}</b><span>km/h</span></div>
        <div className="mc-gear"><b>{gearFor(kmh)}</b><span>GEAR</span></div>
        <div className="mc-fuel"><span>ROAD</span><div><em>E</em>{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 6 ? "on" : ""} />)}<em>F</em></div><b>230 km</b><small>RANGE</small></div>
      </div>
      {narrow ? (
        <div className="mc-dock" aria-hidden="true">
          <span className="mc-dock__pause">{Icon.pause}</span>
          {TABS.map((x) => <span key={x.id} className={`mc-tab mc-tab--${x.id}${tab === x.id ? " on" : ""}`}><i>{x.icon}</i><span>{x.label}</span></span>)}
        </div>
      ) : (
        <div className="mc-dock" role="tablist" aria-label="Moto OS screens">
          <button type="button" className="mc-dock__pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the ride" : "Pause the ride"} aria-pressed={paused}>{paused ? Icon.play : Icon.pause}</button>
          {TABS.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} className={`mc-tab mc-tab--${x.id}${tab === x.id ? " on" : ""}`} onClick={() => { setPicked(true); setTab(x.id); }}>
              <i>{x.icon}</i><span>{x.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
