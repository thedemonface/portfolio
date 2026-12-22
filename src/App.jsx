import { Fragment, useEffect, useRef } from "react";
import MotoCluster from "./MotoCluster";
import Dock from "./Dock";
import { Browser, Gallery, useCycle, useInView, reduced } from "./Showcase";

const EMAIL = "mailto:abhishekshukla7298@gmail.com?subject=Product%20role";
const LINKEDIN = "https://linkedin.com/in/abhis0x0";
const MAIN_ACTION = "Email Abhishek";

const IMG = "/images/projects";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const Ext = ({ href, children, className = "link" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Eyebrow = ({ n, children }) => (
  <p className="eyebrow"><span>{n}</span>{children}</p>
);

/* ---------- hero: who I am, with my photo ---------- */

const Hero = () => (
  <section className="hero hero--me" id="hero" data-enter aria-labelledby="hero-h">
    <div className="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
    <div className="wrap">
      <div className="me reveal">
        <div className="me__text">
          <a className="pill" href="#contact">
            <span className="pill__dot" aria-hidden="true"></span>
            <span>Open to senior PM roles</span>
            <span className="muted">Remote, any time zone</span>
          </a>
          <h1 id="hero-h" className="words">{"I’m Abhishek Shukla, an AI product leader".split(" ").map((w, k) => <Fragment key={k}><span style={{ "--k": k }}><span>{w}</span></span>{" "}</Fragment>)}</h1>
          <p className="hero__lead">
            AI product manager with 5.5+ years in product and delivery. I’m good at finding the problem worth
            solving and getting AI features accurate enough that people trust them and use them. I’ve led a 25
            to 30 person team shipping US healthcare and B2B SaaS products built on generative and agentic AI.
            Open to product roles anywhere in the world, in any time zone.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={EMAIL}>{MAIN_ACTION}<Arrow /></a>
            <a className="btn btn--secondary" href={LINKEDIN} target="_blank" rel="noreferrer">See my LinkedIn</a>
          </div>
        </div>
        <div className="me__photo">
          <div className="me__ring" aria-hidden="true"></div>
          <img src="/images/abhishek-w700.jpg" srcSet="/images/abhishek-w400.jpg 400w, /images/abhishek-w700.jpg 700w, /images/abhishek.jpg 1024w" sizes="(max-width: 639px) 80vw, 520px" width="1024" height="1024" alt="Abhishek Shukla, smiling, in a black blazer" fetchPriority="high" />
        </div>
      </div>
    </div>
  </section>
);

/* ---------- experience ---------- */

const JOBS = [
  {
    logo: "/images/companies/mindbowser-w144.png",
    company: "MindBowser",
    role: "AI Product Manager / Technical Project Manager",
    when: "Jun 2025 to Dec 2026 · Pune",
    points: [
      "Ran 5 projects in parallel, owning product and delivery end to end for 7 AI and healthcare products.",
      "Led a 25 to 30 person team across engineering, QA, DevOps and UI/UX, and lifted resource utilisation by 20%.",
      "Brought in $1M+ of extra revenue through 28+ change requests, with impact analysis, estimates and scope talks.",
      "Took Ennoa AI’s report accuracy from 60-65% to 93% with evals, LLM benchmarks and guardrails.",
      "Took RainyDay from MVP to 2,000+ users, and led KickSnap Phase 3 into Japan and Hong Kong.",
      "Shipped 95% on time, within a 5% budget variance.",
    ],
  },
  {
    logo: "/images/companies/tcs-w144.jpg",
    company: "Tata Consultancy Services",
    role: "Project Manager & Scrum Master",
    when: "May 2022 to Mar 2025 · Mumbai",
    points: [
      "Led the communication team for ICICI Prudential, running three critical applications: email, SMS and WhatsApp campaigns to policyholders.",
      "Cut delivery time by 10% by tightening sprint planning, backlog refinement and reviews.",
      "Lifted customer retention by 20% with sharper segmentation in SQL, Power Query and Excel.",
      "Delivered 100% of campaigns on time with 95% user satisfaction, and cut issue resolution time by 30%.",
    ],
  },
  {
    mark: "AI",
    company: "Ants Innovations",
    role: "Junior Project Coordinator",
    when: "Feb 2021 to May 2022 · Mumbai",
    points: [
      "Led Agile teams shipping web and mobile products, with 100% on-time delivery inside SLAs.",
    ],
  },
];

const Experience = () => (
  <section className="section" id="experience" aria-labelledby="exp-h">
    <div className="wrap">
      <div className="grid prod__head reveal">
        <div className="span-6">
          <h2 id="exp-h">Experience. <span className="muted">5.5 years across product and delivery.</span></h2>
        </div>
        <div className="span-5 start-8 prod__side">
          <p className="t-lead">
            I find the problem worth solving, get AI features accurate enough that people trust them and use
            them, and keep teams shipping on time. At MindBowser I led a 25 to 30 person team building US
            healthcare and B2B SaaS products on agentic AI.
          </p>
          <Ext href={LINKEDIN}>See my LinkedIn profile</Ext>
        </div>
      </div>
      <div className="grid jobs reveal">
        {JOBS.map((job, k) => (
          <article className="job span-4" key={job.company} style={{ "--i": k }}>
            <div className="job__head">
              {job.logo ? (
                <img className="job__logo" src={job.logo} alt={`${job.company} logo`} width="48" height="48" loading="lazy" />
              ) : (
                <span className="job__logo job__logo--mark" aria-hidden="true">{job.mark}</span>
              )}
              <div>
                <h3 className="t-card">{job.company}</h3>
                <p className="job__when">{job.when}</p>
              </div>
            </div>
            <p className="job__role">{job.role}</p>
            <ul className="job__points">
              {job.points.map((p, n) => <li key={p} style={{ "--n": n }}>{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- built 01: Moto OS, the live cluster beside its companion app ---------- */

const COMPANION = [
  { key: "find", label: "Find", src: `${IMG}/moto-os/nearby-w460.webp`, alt: "Moto OS companion finding the Moto OS TFT on the same Wi-Fi" },
  { key: "pair", label: "Connect", src: `${IMG}/moto-os/connected-w460.webp`, alt: "Moto OS companion connected: music, calls and Google Maps now syncing to the TFT" },
  { key: "search", label: "Search", src: `${IMG}/moto-os/phone-nav-w460.webp`, alt: "Moto OS companion searching for Pune on Google Maps" },
  { key: "ride", label: "Ride", src: `${IMG}/moto-os/navigating-w460.webp`, alt: "Moto OS companion navigating to Pune on the TFT, 4 h 22 min and 194 km" },
  { key: "set", label: "Settings", src: `${IMG}/moto-os/settings-w460.webp`, alt: "Moto OS companion settings: theme, permissions and Bluetooth call audio" },
];

const Companion = () => {
  const box = useRef(null);
  const seen = useInView(box, 0.3);
  const [i, pick] = useCycle(COMPANION.length, 3000, seen);
  return (
    <div className="companion" ref={box}>
      <div className="device companion__phone">
        {COMPANION.map((c, k) => (
          <img key={c.key} className={k === i ? "on" : ""} src={c.src} width="460" height="1024" alt={k === i ? c.alt : ""} aria-hidden={k === i ? undefined : true} loading="lazy" draggable="false" />
        ))}
      </div>
      <div className="dots" role="group" aria-label="Moto OS companion screens">
        {COMPANION.map((c, k) => (
          <button key={c.key} type="button" aria-pressed={k === i} aria-label={`Show the companion’s ${c.label} screen`} onClick={() => pick(k)}></button>
        ))}
      </div>
    </div>
  );
};

const ProdHead = ({ id, n, group, title, children }) => (
  <div className="grid prod__head reveal">
    <div className="span-6">
      <Eyebrow n={n}>{group}</Eyebrow>
      <h2 id={`${id}-h`}>{title}</h2>
    </div>
    <div className="span-5 start-8 prod__side">{children}</div>
  </div>
);

const MotoOS = () => (
  <section className="section prod" id="moto-os" aria-labelledby="moto-os-h">
    <div className="wrap">
      <ProdHead id="moto-os" n="01" group="Built end to end" title="Moto OS runs the bike’s display">
        <p className="t-lead">
          A cockpit OS for Indian motorcycles: an app on the bike’s TFT and a companion on your phone.
          Pick a place on the phone and Google Maps, calls and music show up on the bike. Pitched to
          Royal Enfield’s product and tech leadership, and talking to OEMs about SDK licensing.
        </p>
        <Ext href="https://moto-os.netlify.app">See the Moto OS site</Ext>
      </ProdHead>
      <div className="moto-stage reveal">
        <div className="moto-stage__tft">
          <div className="moto-screen moto-live" role="group" aria-label="Moto OS on a motorcycle display, live: map with the next turn, music, phone, speed, gear and fuel range">
            <MotoCluster />
          </div>
        </div>
        <div className="moto-link" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <Companion />
      </div>
    </div>
  </section>
);

/* ---------- built 02: Molo ---------- */

const MOLO = `${IMG}/molo/app`;
const phone = (src, alt, w = 480, h = 1046) => ({ src, alt, w, h });
const MOLO_SCREENS = [
  phone(`${IMG}/molo/sell-ai.webp`, "Molo onboarding: sell smarter with AI, turn a few photos into a full ad", 540, 959),
  phone(`${MOLO}/light-home-bikes.webp`, "Molo home: buy and sell cars and bikes in Mumbai, bikes by category"),
  phone(`${MOLO}/dark-home-cars.webp`, "Molo home switched to cars: hatchback, sedan, SUV, MUV and more"),
  phone(`${MOLO}/light-featured-bikes.webp`, "Molo featured near you: a 2024 Yezdi Adventure for ₹2,12,000"),
  phone(`${MOLO}/dark-ads.webp`, "Molo my ads: three active listings with views and chats"),
  phone(`${MOLO}/light-chat.webp`, "Molo chat with quick replies: is it still available, what’s your best price"),
  phone(`${MOLO}/light-featured-cars.webp`, "Molo featured cars: a 2020 VW Polo, 44,890 km, Mumbai"),
  phone(`${MOLO}/dark-profile.webp`, "Molo profile: edit profile, my ads, saved items, location and notifications"),
  phone(`${MOLO}/light-colour-mode.webp`, "Molo settings: help, colour mode, privacy policy and terms"),
];

const Molo = () => (
  <section className="section prod" id="molo" aria-labelledby="molo-h">
    <div className="wrap">
      <ProdHead id="molo" n="02" group="Built end to end" title="Molo sells used bikes and cars">
        <p className="t-lead">
          Android and iOS apps for buying and selling used bikes and cars. Sellers add photos and the RC,
          and Gemini drafts the title, specs and a price, so an ad goes live in about two minutes. RC,
          insurance and PUC status show on every ad.
        </p>
      </ProdHead>
      <Gallery name="Molo" screens={MOLO_SCREENS} />
    </div>
  </section>
);

/* ---------- built 03: Yatrik, the web app up top, the phone app below ---------- */

const Y = `${IMG}/yatrik`;
const YATRIK_HOST = "yatrik-web.yatrik-mock-irctc.workers.dev";
const YATRIK_PAGES = [
  { key: "home", label: "Home", url: `${YATRIK_HOST}/en/app`, src: `${Y}/desk-light-home.webp`, alt: "Yatrik web app: where are you headed, a trip box with voice input and example trips" },
  { key: "trips", label: "Trips", url: `${YATRIK_HOST}/en/app/trips`, src: `${Y}/desk-light-trips.webp`, alt: "Yatrik my trips: bookings, scheduled Tatkal and ticket status" },
  { key: "setup", label: "Agent setup", url: `${YATRIK_HOST}/en/app/setup`, src: `${Y}/desk-dark-setup.webp`, alt: "Yatrik agent setup: link IRCTC, payment, automation" },
  { key: "profile", label: "Profile", url: `${YATRIK_HOST}/en/app/profile`, src: `${Y}/desk-light-profile.webp`, alt: "Yatrik profile and agent settings: IRCTC account, travellers, UPI auto-pay limit" },
];
const YATRIK_PHONES = [
  phone(`${Y}/phone-light-home.webp`, "Yatrik home on a phone: where are you headed", 480, 1038),
  phone(`${Y}/phone-dark-login.webp`, "Yatrik login with a mobile number", 480, 1038),
  phone(`${Y}/phone-light-otp.webp`, "Yatrik OTP step", 480, 1038),
  phone(`${Y}/phone-dark-home.webp`, "Yatrik home with example trips in Hindi and English", 480, 1038),
  phone(`${Y}/phone-light-setup.webp`, "Yatrik: let us set up your agent, step one, link IRCTC", 480, 1038),
  phone(`${Y}/phone-dark-trips.webp`, "Yatrik my trips", 480, 1038),
  phone(`${Y}/phone-light-profile.webp`, "Yatrik profile and agent settings", 480, 1038),
];

const Yatrik = () => (
  <section className="section prod" id="yatrik" style={{ "--h": 2 }} aria-labelledby="yatrik-h">
    <div className="wrap">
      <ProdHead id="yatrik" n="03" group="Built end to end" title="Yatrik books train tickets for you">
        <p className="t-lead">
          An AI travel agent. Type a trip in Hindi or English, like “Patna se Delhi parso, 3AC, 2 log”.
          It finds the train, books Tatkal when the window opens, handles the Aadhaar OTP and pays within
          a UPI limit you set. Next.js on Cloudflare Workers, with Gemini or Claude.
        </p>
      </ProdHead>
      <div className="yatrik-web">
        <Browser name="Yatrik" pages={YATRIK_PAGES} />
      </div>
      <Gallery name="Yatrik" screens={YATRIK_PHONES} />
    </div>
  </section>
);

/* ---------- led 01 and 02: KickSnap and RainyDay ---------- */

const KS = `${IMG}/kicksnap`;
const KICKSNAP = [
  ["ar-tryon", 812, "KickSnap AR try-on of Adidas RUN 70s"],
  ["home-japan", 812, "KickSnap home in Japanese with ways to search"],
  ["explore", 812, "KickSnap explore sneakers"],
  ["ar-scan", 812, "KickSnap AR: put your feet in the picture"],
  ["ar-puma", 812, "KickSnap AR try-on of PUMA Palermo Classic"],
  ["compare-prices", 812, "KickSnap matching sneakers with prices in yen"],
  ["onboarding-1", 812, "KickSnap onboarding: snap your favourite sneakers"],
  ["welcome", 812, "KickSnap sign-up with WeChat, Google and Apple"],
  ["connections", 870, "KickSnap sneakerheads: connection requests"],
  ["search-people", 812, "KickSnap search for people to follow"],
].map(([f, h, alt]) => phone(`${KS}/${f}-w375.webp`, alt, 375, h));

const RD = `${IMG}/rainyday`;
const RAINYDAY = [
  ["community", "RainyDay community board: South Slope parents posting"],
  ["parent-group", "RainyDay parent group chat planning a playground meet"],
  ["activities-map", "RainyDay activities on a map of Park Slope"],
  ["activity-detail", "RainyDay activity: Tot Footy Soccer, free, ages 2 to 5"],
  ["group-chat", "RainyDay group chat with photos from a ski trip"],
  ["activity-filters", "RainyDay filters: distance, date, time, age and category"],
].map(([f, alt]) => phone(`${RD}/${f}-w480.webp`, alt, 480, 995));

const KickSnap = () => (
  <section className="section prod" id="kicksnap" aria-labelledby="kicksnap-h">
    <div className="wrap">
      <ProdHead id="kicksnap" n="04" group="Product I led" title="Lifted KickSnap’s AI chat use from 10% to 80%">
        <p className="t-lead">
          Sneaker discovery with AR try-on: point the camera at your feet and see the pair on you. I led it
          through three phases, and Phase 3 took it to Japan and Hong Kong.
        </p>
        <Ext href="https://kicksnap.app/">Visit kicksnap.app</Ext>
      </ProdHead>
      <Gallery name="KickSnap" screens={KICKSNAP} />
    </div>
  </section>
);

const RainyDay = () => (
  <section className="section prod" id="rainyday" aria-labelledby="rainyday-h">
    <div className="wrap">
      <ProdHead id="rainyday" n="05" group="Product I led" title="Grew RainyDay to 2,000+ parents">
        <p className="t-lead">
          A parenting app for Brooklyn and Manhattan: local activities on a map, a community board and parent
          group chats. I took it from MVP to 2,000+ users, and after an A/B-tested onboarding, 70% of users
          message other parents.
        </p>
        <Ext href="https://www.rainydayparents.com/">Visit RainyDay</Ext>
      </ProdHead>
      <Gallery name="RainyDay" screens={RAINYDAY} bare />
    </div>
  </section>
);

/* ---------- led 03: Ennoa AI, a desktop app in a browser ---------- */

const EN = `${IMG}/ennoaai`;
const ENNOA_PAGES = [
  { key: "dash", label: "Dashboard", url: "app.ennoa.ai", src: `${EN}/dashboard-w1280.webp`, alt: "Ennoa AI dashboard with practices, patients and AI analysis reports" },
  { key: "patients", label: "Patients", url: "app.ennoa.ai", src: `${EN}/patients-w1280.webp`, alt: "Ennoa AI patient list" },
  { key: "analysis", label: "AI analysis", url: "app.ennoa.ai", src: `${EN}/analysis-w1280.webp`, alt: "Ennoa AI analysis report for a patient" },
  { key: "summary", label: "Summary", url: "app.ennoa.ai", src: `${EN}/summary-w1280.webp`, alt: "Ennoa AI report summary" },
  { key: "risk", label: "Risk insight", url: "app.ennoa.ai", src: `${EN}/risk-insight-w1280.webp`, alt: "Ennoa AI risk insight" },
];

const Ennoa = () => (
  <section className="section prod" id="ennoa" aria-labelledby="ennoa-h">
    <div className="wrap">
      <div className="grid prod__split">
        <div className="span-4 prod__side reveal">
          <Eyebrow n="06">Product I led</Eyebrow>
          <h2 id="ennoa-h">Took Ennoa AI’s accuracy from 60-65% to 93%</h2>
          <p className="t-lead">
            GenAI reports for dental clinics. I set up the evals, LLM benchmarks and guardrails that got the
            AI accurate enough for clinics to rely on.
          </p>
          <Ext href="https://app.ennoa.ai">Visit Ennoa AI</Ext>
        </div>
        <div className="span-8 start-5">
          <Browser name="Ennoa AI" pages={ENNOA_PAGES} />
        </div>
      </div>
    </div>
  </section>
);

/* ---------- skills ---------- */

const ICON = "/assets/icons";
const SKILLS = [
  {
    title: "Building with AI, hands-on",
    note: "I build first versions myself, not only spec them.",
    logos: [["claude", "Claude"], ["cursor", "Cursor"], ["antigravity", "Google Antigravity"], ["google-aistudio", "Google AI Studio"], ["gemini", "Gemini"]],
    items: ["Claude Code", "Cursor", "Google Antigravity", "Google AI Studio", "Gemini API", "Figma Make", "Google Stitch"],
  },
  {
    title: "Cloud and backend",
    note: "What Molo, Yatrik and the MindBowser products run on.",
    logos: [["supabase", "Supabase"], ["cloudflare", "Cloudflare"], ["firebase", "Firebase"], ["aws", "AWS"], ["google-cloud", "Google Cloud"], ["azure", "Azure"]],
    items: ["Supabase", "Cloudflare Workers", "Firebase", "AWS S3, Lambda, ECS", "GCP Vertex AI", "Azure AI", "Terraform", "API keys and auth"],
  },
  {
    title: "AI product",
    note: "How Ennoa AI went from 60-65% to 93% accuracy.",
    logos: [],
    items: ["Generative AI", "Agentic AI", "LLMs", "RAG", "Prompt engineering", "AI agents", "MCP", "Vector databases", "AI evals, precision and recall", "Hallucination checks", "Human in the loop"],
  },
  {
    title: "Product and delivery",
    note: "5.5 years of running teams from discovery to release.",
    logos: [["jira", "Jira"], ["confluence", "Confluence"], ["figma", "Figma"]],
    items: ["Roadmaps and strategy", "Discovery and research", "PRDs and user stories", "RICE, MoSCoW, Kano", "OKRs, DAU/MAU, retention", "Go-to-market", "A/B testing", "Budgeting and resource planning", "Risk and change requests", "Agile, Scrum, Kanban"],
  },
];

const Skills = () => (
  <section className="section" id="skills" aria-labelledby="skills-h">
    <div className="wrap">
      <div className="grid prod__head reveal">
        <div className="span-6">
          <h2 id="skills-h">Skills and tools</h2>
        </div>
        <div className="span-5 start-8 prod__side">
          <p className="t-lead">The AI and cloud tools here are ones I build with myself.</p>
        </div>
      </div>
      <div className="grid skills reveal">
        {SKILLS.map((g, k) => (
          <article className="skill span-6" key={g.title} style={{ "--i": k }}>
            <div className="skill__top">
              <h3 className="t-card">{g.title}</h3>
              {g.logos.length > 0 && (
                <div className="skill__logos">
                  {g.logos.map(([f, n]) => <span className="skill__logo" key={f} title={n}><img src={`${ICON}/${f}.svg`} alt={n} width="28" height="28" loading="lazy" /></span>)}
                </div>
              )}
            </div>
            <p className="skill__note">{g.note}</p>
            <ul className="skill__tags">
              {g.items.map((t, n) => <li key={t} style={{ "--n": n }}>{t}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- closing ---------- */

const Footer = () => (
  <footer className="footer closing" id="contact" aria-labelledby="close-h">
    <div className="wrap">
      <div className="cta-band reveal">
        <div className="cta-band__text">
          <p className="cta-band__pill"><span className="pill__dot" aria-hidden="true"></span>Available now · Remote, any time zone</p>
          <h2 id="close-h">Open to senior product roles</h2>
          <p>Open to product roles anywhere in the world, in any time zone. I work remotely from Mumbai, India.</p>
        </div>
        <div className="cta-band__btns">
          <a className="btn btn--xl cta-band__primary" href={EMAIL}>{MAIN_ACTION}<Arrow /></a>
          <a className="btn btn--xl cta-band__secondary" href={LINKEDIN} target="_blank" rel="noreferrer">See my LinkedIn<Arrow /></a>
        </div>
      </div>
      <div className="closing__links">
        <div className="footer__legal">
          <span>© 2026 Abhishek Shukla</span>
          <span className="credits">Product names and logos belong to their owners.</span>
        </div>
      </div>
    </div>
  </footer>
);

/* screens and cards rise in once as their section comes into view (never under reduced motion) */
const useReveal = () => {
  useEffect(() => {
    if (reduced()) return;
    // Every pass plays it again: a block comes in when a slice of it reaches the screen and resets once it
    // has left the screen completely, so scrolling back up or down plays the entrance again. The page's
    // scroll direction decides whether things rise from below or drop from above.
    const root = document.documentElement;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 2) root.dataset.dir = y > lastY ? "down" : "up";
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting && e.intersectionRatio > 0.08) e.target.classList.add("is-in");
        else if (!e.isIntersecting) e.target.classList.remove("is-in");
      }),
      { threshold: [0, 0.08, 0.2] }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
};

const App = () => {
  useReveal();
  return (
    <>
      <Dock email={EMAIL} action={MAIN_ACTION} />
      <main id="top">
        <Hero />
        <Experience />
        <MotoOS />
        <Molo />
        <Yatrik />
        <KickSnap />
        <RainyDay />
        <Ennoa />
        <Skills />
      </main>
      <Footer />
    </>
  );
};

export default App;
