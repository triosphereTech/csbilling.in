"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Loop, Features, Compare, FAQ } from "./Sections";
import { Logo, Modules, KeyPoints, DemoSection, SiteFooter, CheckIcon, ArrowIcon } from "./Blocks";

export { Logo };

const IMG = "/Media/Images";

/* ---------- hooks ---------- */

// Adds .is-in to any [data-reveal] element once it enters the viewport.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// 0..1 progress of an element scrolling through a tall wrapper.
function useScrollProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / (total || 1))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}

/* ---------- icons ---------- */

const Icon = {
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>
  ),
  bill: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>
  ),
  upload: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
  ),
  laurel: (
    <svg viewBox="0 0 24 40" fill="currentColor"><g opacity=".9">{[6, 13, 20, 27].map((y, i) => (<ellipse key={i} cx="8" cy={y} rx="3.2" ry="5.5" transform={`rotate(-35 8 ${y})`}/>))}{[9, 16, 23, 30].map((y, i) => (<ellipse key={i} cx="15" cy={y} rx="3" ry="5" transform={`rotate(35 15 ${y})`}/>))}</g></svg>
  ),
};

/* ---------- sections ---------- */

// Same order as the sections on the page, so the underline moves left to right.
const NAV = [
  { id: "features", label: "Features", href: "/#features" },
  { id: "how", label: "How it works", href: "/#how" },
  { id: "faq", label: "FAQ", href: "/#faq" },
  { id: "demo", label: "Contact", href: "/contact" },
];

// Id of the menu item whose section is on screen (null in between).
function useActiveSection() {
  const path = usePathname();
  const [active, setActive] = useState(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (path.startsWith("/contact")) return setActive("demo");
      const line = window.innerHeight * 0.45;
      const hit = NAV.find(({ id }) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top <= line && r.bottom > line;
      });
      setActive(hit ? hit.id : null);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [path]);
  return active;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  // While the mobile menu is open: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const mq = window.matchMedia("(min-width: 901px)");
    const close = () => setOpen(false);
    const onKey = (e) => { if (e.key === "Escape") close(); };
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", close);
    };
  }, [open]);
  const linksRef = useRef(null);
  const lineRef = useRef(null);
  useEffect(() => {
    const nav = linksRef.current;
    const line = lineRef.current;
    const place = () => {
      const link = active && nav.querySelector(`[data-id="${active}"]`);
      line.style.opacity = link ? 1 : 0;
      if (!link) return;
      // Percentages, so the position is correct at any page scale.
      const n = nav.getBoundingClientRect();
      const r = link.getBoundingClientRect();
      if (!n.width) return;
      line.style.left = `${((r.left - n.left) / n.width) * 100}%`;
      line.style.width = `${(r.width / n.width) * 100}%`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <a href="/" aria-label="Home"><Logo /></a>
      <nav className="nav__links" ref={linksRef}>
        {NAV.map((n) => (
          <a key={n.id} href={n.href} data-id={n.id} className={active === n.id ? "is-active" : ""} aria-current={active === n.id ? "location" : undefined}>{n.label}</a>
        ))}
        <span className="nav__line" ref={lineRef} aria-hidden />
      </nav>
      <div className="nav__actions">
        <a href="#" className="nav__signin">Sign in</a>
        <a href="/#demo" className="btn btn--outline">Book a demo</a>
        <button className="nav__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
    </header>
    {/* Outside the header: its blur would otherwise trap a full-screen panel inside the pill. */}
    <div id="mobile-menu" className={`mmenu ${open ? "mmenu--open" : ""}`} inert={!open}>
      <nav className="mmenu__links" aria-label="Mobile">
        {NAV.map((n) => (
          <a key={n.id} href={n.href} onClick={() => setOpen(false)}>{n.label}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
          </a>
        ))}
        <a href="#" onClick={() => setOpen(false)}>Sign in
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
        </a>
      </nav>
      <div className="mmenu__foot">
        <p>Have a question? Talk to our team and see CBilling in action.</p>
        <a href="/#demo" className="btn btn--primary btn--lg" onClick={() => setOpen(false)}>Book a free demo</a>
      </div>
    </div>
    </>
  );
}

const TABS = [
  { key: "dash", label: "Dashboard", icon: Icon.grid, src: `${IMG}/Mockups/Dashboard.png` },
  { key: "bill", label: "New bill", icon: Icon.bill, src: `${IMG}/Mockups/image.png` },
  { key: "import", label: "Import", icon: Icon.upload, src: `${IMG}/Mockups/ImportData.png` },
];
const SLIDE_MS = 3000;
// The set is repeated so slides wrap around off-screen and the loop never jumps back.
const SLIDES = [...TABS, ...TABS];

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="eyebrow rise" style={{ "--d": "0ms" }}>Made for CS and CA professionals</p>
          <h1 className="hero__title rise" style={{ "--d": "80ms" }}>Simplify your billing and focus on your clients</h1>
          <p className="hero__sub rise" style={{ "--d": "160ms" }}>
            Bills, payments, TDS and reminders in one calm place for your CS or CA practice.
          </p>
          <div className="hero__ctas rise" style={{ "--d": "240ms" }}>
            <a href="#demo" className="btn btn--primary btn--lg">Book a free demo</a>
            <a href="#features" className="btn btn--outline btn--lg">See features</a>
          </div>
        </div>
        <div className="hero__art rise" style={{ "--d": "200ms" }}>
          {/* Temporary illustration: replace with the final artwork */}
          <img src={`${IMG}/Props/Hero.png`} alt="CA and CS professionals using CBilling" />
        </div>
      </div>
    </section>
  );
}

function Screens() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="screens">
      <div className="slider" aria-roledescription="carousel" aria-label="Product screens">
        {SLIDES.map((t, i) => {
          const n = SLIDES.length;
          let o = (i - active + n) % n;
          if (o > n / 2) o -= n;
          const near = Math.abs(o) <= 1;
          return (
            <div
              key={i}
              className={`slide ${o === 0 ? "slide--on" : ""} ${near ? "" : "slide--off"}`}
              style={{ "--o": o, "--s": o === 0 ? 1 : 0.86 }}
              aria-hidden={o !== 0}
              onClick={near && o !== 0 ? () => setActive(i) : undefined}
            >
              <h2 className="slide__title"><span className="tab__icon">{t.icon}</span>{t.label}</h2>
              <div className="showcase__frame">
                <div className="showcase__chrome"><i /><i /><i /></div>
                <div className="showcase__stage"><img className="slide__img" src={t.src} alt={`${t.label} screen`} /></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const THOUGHTS = [
  { q: "Did client fees for Q2 actually come in?", pos: "t1", who: "A" },
  { q: "Which bills are 90+ days overdue?", pos: "t2", who: "R" },
  { q: "How much TDS was deducted this year?", pos: "t3", who: "M" },
  { q: "Where's that ROC reimbursement I paid?", pos: "t4", who: "S" },
];

function Thoughts() {
  return (
    <section className="thoughts">
      {THOUGHTS.map((t, i) => (
        <div key={i} className={`thought ${t.pos}`} data-reveal style={{ "--d": `${i * 140}ms` }}>
          <span className="thought__bubble">{t.q}</span>
          <span className="thought__dot" />
          <span className="thought__avatar">{t.who}</span>
        </div>
      ))}
      <p className="thoughts__center" data-reveal>
        Questions every practice<br /><em>asks at month end.</em>
      </p>
    </section>
  );
}

// Sentence whose words light up as you scroll; inline UI chips sit between words.
const STORY = [
  "CBilling helps you raise", { chip: "bill" }, "GST-ready bills,",
  "record", { chip: "pay" }, "payments and TDS, chase", { chip: "bell" }, "overdue fees",
  "and keep every", { chip: "clients" }, "client ledger in one place.",
];

function Chip({ type }) {
  if (type === "bill")
    return (
      <span className="chip chip--bill">
        <span className="chip__paper"><b>INVOICE</b><i /><i /><i /></span>
      </span>
    );
  if (type === "pay")
    return (
      <span className="chip chip--pay">
        <span className="pill"><span className="pill__ok">{Icon.check}</span>₹27,350</span>
        <span className="pill pill--2"><span className="pill__ok">{Icon.check}</span>₹10,000</span>
      </span>
    );
  if (type === "bell")
    return (<span className="chip chip--bell"><span>20</span> overdue</span>);
  return (
    <span className="chip chip--faces">
      {["CP", "AS", "RM"].map((x) => (<span key={x}>{x}</span>))}
    </span>
  );
}

function Story() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const words = [];
  STORY.forEach((part) => {
    if (typeof part === "string") part.split(" ").forEach((w) => words.push(w));
    else words.push(part);
  });
  const n = words.length;
  return (
    <section className="story" ref={ref}>
      <div className="story__sticky">
        <div className="story__panel" style={{ "--p": p }}>
          <p className="story__text">
            {words.map((w, i) => {
              const lit = Math.min(1, Math.max(0, p * 1.35 * n - i));
              const style = { "--lit": lit };
              return typeof w === "string" ? (
                <span key={i} className="word" style={style}>{w} </span>
              ) : (
                <span key={i} className="word word--chip" style={style}><Chip type={w.chip} /> </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "Import your past bills.", body: "Bring clients and bills over from Excel. Bill numbers are kept exactly as they are.",
    card: (
      <div className="mini">
        <div className="mini__steps">
          {["Upload", "Map", "Review", "Import"].map((s, i) => (
            <span key={s} className={i < 3 ? "done" : ""}><b>{i < 3 ? "✓" : i + 1}</b>{s}</span>
          ))}
        </div>
        <div className="mini__row"><span>Bill 2026-27.xlsx</span><span className="tag tag--ok">● Completed</span></div>
        <div className="mini__stats"><div><b>58</b>Bills</div><div><b>43</b>New clients</div><div><b>0</b>Skipped</div></div>
      </div>
    ),
  },
  {
    title: "Raise a bill in seconds.", body: "Audit, tax and compliance fees with reimbursements in one bill, with a live preview as you type.",
    card: (
      <div className="mini">
        <div className="mini__head"><b>CIPA/2026-27/060</b><span>27 Nov 2026</span></div>
        <div className="mini__line"><span>Annual filing FY 2025-26</span><b>₹15,000</b></div>
        <div className="mini__line"><span>ROC filing fees (reimb.)</span><b>₹1,200</b></div>
        <div className="mini__line"><span>GST @ 18%</span><b>₹2,700</b></div>
        <div className="mini__total"><span>Total payable</span><b>₹18,900</b></div>
        <span className="cursor"><svg viewBox="0 0 24 24"><path d="M4 3l16 7-7 2-2 7z" /></svg><em>You</em></span>
      </div>
    ),
  },
  {
    title: "Record payments and TDS.", body: "Match what came in against each bill. TDS and outstanding update instantly.",
    card: (
      <div className="mini mini--center">
        <span className="ok-badge">{Icon.check}</span>
        <p className="mini__okt">Payment recorded</p>
        <p className="mini__sub">CIPA/2026-27/058 · Mehta Industries</p>
        <div className="mini__line"><span>Received</span><b>₹16,650</b></div>
        <div className="mini__line"><span>TDS @ 10%</span><b>₹1,500</b></div>
        <div className="mini__line"><span>Balance</span><b className="ok">₹0</b></div>
      </div>
    ),
  },
  {
    title: "Send reminders.", body: "Overdue clients get a polite nudge by email, sorted by how long bills have waited.",
    card: (
      <div className="mini">
        {[["0–30 days", 8, "₹27,350", "b"], ["31–60 days", 4, "₹10,000", "a"], ["61–90 days", 22, "₹57,846", "o"], ["Over 90 days", 100, "₹2,81,289", "r"]].map(([l, w, v, c]) => (
          <div key={l} className="age"><span>{l}</span><i><em className={`age--${c}`} style={{ "--w": `${w}%` }} /></i><b>{v}</b></div>
        ))}
        <div className="notif"><span className="notif__logo">cs</span><div><b>Reminder sent</b><p>20 clients nudged about overdue bills.</p></div></div>
      </div>
    ),
  },
];

function HowItWorks() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  return (
    <section className="how" id="how" ref={ref}>
      <div className="how__sticky">
        <img className="how__grass" src={`${IMG}/Props/Grass.avif`} alt="" style={{ transform: `translateY(${(1 - p) * 8}%) scale(${1.04 + p * 0.04})` }} />
        <div className="how__track" style={{ "--p": p }}>
          <h2 className="how__title">See how<br />CBilling works</h2>
          {STEPS.map((s, i) => (
            <article key={i} className="step">
              <p className="step__text"><b>{s.title}</b> {s.body}</p>
              <div className="step__visual">{s.card}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const ALT = [
  {
    title: "Import your past bills", hl: "past bills", body: "Bring clients and bills over from Excel, without retyping anything.",
    points: ["Upload, map, review and import", "Bill numbers kept exactly as they are", "Clients created along the way"],
    img: `${IMG}/Mockups/ImportData.png`, alt: "Import data screen",
  },
  {
    title: "Raise a bill in seconds", hl: "bill", body: "Audit, tax and compliance fees with reimbursements, all in one bill.",
    points: ["Live preview as you type", "GST charged only on your fees", "Reimbursements shown separately"],
    img: `${IMG}/Mockups/image.png`, alt: "New bill screen",
  },
  {
    title: "Record payments and TDS", hl: "payments and TDS", body: "Match what came in against each bill and see the balance straight away.",
    points: ["Full or part payments", "TDS tracked on every bill", "Outstanding updates instantly"],
    card: STEPS[2].card,
  },
  {
    title: "Stay on top of what's due", hl: "what's due", body: "See your whole practice on one dashboard and follow up at the right time.",
    points: ["Overdue bills at a glance", "Reminders sorted by age", "Figures for the full financial year"],
    img: `${IMG}/Mockups/Dashboard.png`, alt: "Dashboard screen",
  },
];

function AltRows() {
  return (
    <section className="sec alt" id="how">
      <div className="sec-head" data-reveal>
        <p className="sec-eyebrow">How it works</p>
        <h2>See how CBilling works</h2>
        <p>From your old Excel sheet to a paid bill, one simple step at a time.</p>
      </div>
      {ALT.map((r) => (
        <div key={r.title} className="alt__row">
          <div className="alt__text" data-reveal>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
            <ul>{r.points.map((x) => (<li key={x}><span>{CheckIcon}</span>{x}</li>))}</ul>
            <a href="/contact" className="alt__link" aria-label={`Book a demo: ${r.title}`}>Book a demo {ArrowIcon}</a>
          </div>
          <div className="alt__media" data-reveal style={{ "--d": "120ms" }}>
            {r.img ? <img src={r.img} alt={r.alt} loading="lazy" /> : r.card}
          </div>
        </div>
      ))}
    </section>
  );
}

// Image and text swap sides on every row. The text sticks while its image scrolls past.
function FeatureRows() {
  return (
    <section className="sec frows" id="features">
      <div className="sec-head" data-reveal>
        <p className="sec-eyebrow">Billing features</p>
        <h2>Everything a CS or CA practice bills for, in one place</h2>
        <p>Built around audit, tax and compliance fees, reimbursements and TDS, not retail invoices.</p>
      </div>
      <div className="wrap">
        {ALT.map((r, i) => {
          const [before, after] = r.title.split(r.hl);
          return (
            <div key={r.title} className={`frow ${i % 2 ? "frow--flip" : ""}`}>
              <div className={`frow__media ${i % 2 ? "frow__media--tint" : ""}`} data-reveal>
                {r.img ? <img src={r.img} alt={r.alt} loading="lazy" /> : <div className="frow__card">{r.card}</div>}
              </div>
              <div className="frow__text">
                <h3>{before}<span className="hl">{r.hl}</span>{after}</h3>
                <p>{r.body}</p>
                <ul>{r.points.map((x) => (<li key={x}><span>{CheckIcon}</span>{x}</li>))}</ul>
                <a href="#demo" className="more">Book a demo {ArrowIcon}</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Letter() {
  return (
    <section className="letter" id="letter">
      <img className="prop prop--clip" src={`${IMG}/Props/Paperclipblack.avif`} alt="" data-reveal />
      <img className="prop prop--pen" src={`${IMG}/Props/Pen.avif`} alt="" data-reveal />
      <div className="paper" data-reveal>
        <div className="paper__back" />
        <div className="paper__sheet" style={{ backgroundImage: `url(${IMG}/Props/Paper.avif)` }}>
          <img className="paper__pin" src={`${IMG}/Props/Paperclipsmall.avif`} alt="" />
          <h2>A letter<br />from the makers</h2>
          <p>We built CBilling after watching Company Secretaries spend their evenings on spreadsheets. Every bill, every payment and every TDS entry needed effort across different files.</p>
          <p>Generic accounting software doesn&apos;t understand professional fees, reimbursements at actuals, or the way a CS practice actually numbers its bills.</p>
          <p>So we made something calmer. Import what you already have, raise bills that look like yours, and always know who owes what.</p>
          <p><strong>Our goal is to give your evenings back. Your practice, your format, your data — always.</strong></p>
          <span className="sign">Team Triosphere</span>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta-wrap" id="cta">
      <div className="cta" data-reveal>
        <p className="cta__eyebrow">Free 20-minute demo</p>
        <h2>See your own bills in CBilling</h2>
        <p>Send us one Excel sheet. On the call we&apos;ll show your clients, bills and outstanding, already imported.</p>
        <div className="cta__btns">
          <a href="/contact" className="btn btn--white btn--lg">Book a free demo <span className="btn__ic">{ArrowIcon}</span></a>
          <a href="mailto:hello@csbilling.in" className="btn btn--ghost btn--lg">Email us a question</a>
        </div>
        <ul className="cta__ticks">
          <li>{CheckIcon} Free setup and import</li>
          <li>{CheckIcon} No card required</li>
          <li>{CheckIcon} Keep your bill numbers</li>
        </ul>
        <hr />
        <footer className="foot">
          <div>
            <p className="foot__made"><b>Proudly made in India</b> © 2026 Triosphere</p>
            <nav>
              <a href="/#how">How it works</a><a href="/#features">Features</a><a href="/#faq">FAQ</a><a href="/contact">Contact</a><a href="#">Terms of Service</a><a href="#">Privacy Policy</a>
            </nav>
          </div>
          <Logo light />
        </footer>
      </div>
    </section>
  );
}

export default function Landing() {
  useReveal();
  return (
    <main className="landing">
      <Nav />
      <Hero />
      {/* <Screens /> */}
      {/* <Thoughts /> */}
      <FeatureRows />
      <Loop />
      <Modules />
      <KeyPoints />
      {/* <Features /> */}
      {/* <Story /> */}
      {/* <HowItWorks /> */}
      {/* <AltRows /> */}
      {/* <Letter /> */}
      <Compare />
      <FAQ />
      <DemoSection />
      {/* <CTA /> */}
      <SiteFooter />
    </main>
  );
}
