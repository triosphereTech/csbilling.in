"use client";

import { useState } from "react";

/* ---------- icons ---------- */

const s = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
const I = {
  bill: <svg {...s}><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h7M9 15h7M9 18h4" /></svg>,
  split: <svg {...s}><path d="M5 3h14v18H5z" /><path d="M8 8h8M8 12h3M13 12h3M8 16h3M13 16h3" /></svg>,
  rupee: <svg {...s}><circle cx="12" cy="12" r="9" /><path d="M9 7.5h6.5M9 10.5h6.5M9 7.5c5 0 5 5.5 0 5.5l4.5 4" /></svg>,
  percent: <svg {...s}><path d="M6 18 18 6" /><circle cx="7.5" cy="7.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" /></svg>,
  hash: <svg {...s}><path d="M5 9h15M4 15h15M10 3 8 21M16 3l-2 18" /></svg>,
  upload: <svg {...s}><path d="M12 15V4m0 0-4 4m4-4 4 4" /><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></svg>,
  bell: <svg {...s}><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z" /><path d="M10 21h4" /></svg>,
  book: <svg {...s}><path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14" /></svg>,
  repeat: <svg {...s}><path d="M17 2l3 3-3 3" /><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3" /><path d="M20 13v2a4 4 0 0 1-4 4H4" /></svg>,
  chart: <svg {...s}><path d="M4 4v16h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></svg>,
  quote: <svg {...s}><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></svg>,
  clock: <svg {...s}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  bank: <svg {...s}><path d="M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18" /></svg>,
  users: <svg {...s}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></svg>,
  tag: <svg {...s}><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /></svg>,
  mail: <svg {...s}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>,
  grid: <svg {...s}><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></svg>,
  cart: <svg {...s}><path d="M3 4h2l2.5 11h11L21 7H6.5" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></svg>,
  phone: <svg {...s}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>,
  pin: <svg {...s}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>,
  check: <svg {...s} strokeWidth={2.4}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  arrow: <svg {...s} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
};

export function Logo({ light }) {
  return (
    <span className={`logo ${light ? "logo--light" : ""}`}>
      <img className="logo__mark" src="/Media/Images/logo.png" alt="" width="34" height="34" />
      <span className="logo__word">CBilling</span>
    </span>
  );
}

/* ---------- Modules: tabs on the left, a grid of module cards on the right ---------- */

const MODULES = [
  {
    name: "Billing",
    body: "Raise the right bill at the right time. Start from a quotation, a repeating schedule or work you haven't billed yet, never from a blank page.",
    cards: [
      { t: "Bills", d: "Fees and reimbursements on one GST-ready bill.", icon: I.bill },
      { t: "Quotations", d: "Send a quote first, bill it when it's approved.", icon: I.quote },
      { t: "Recurring bills", d: "Retainers and annual filings billed on schedule.", icon: I.repeat },
      { t: "Unbilled work", d: "See finished work that hasn't been billed yet.", icon: I.clock },
    ],
  },
  {
    name: "Collections",
    body: "Know what came in and what is still out. Match receipts to bills, keep TDS on record and follow up before fees go stale.",
    cards: [
      { t: "Payments", d: "Full or part payments recorded against each bill.", icon: I.rupee },
      { t: "TDS", d: "Deducted TDS tracked on every bill and client.", icon: I.percent },
      { t: "Bank reconciliation", d: "Tick off receipts against your bank statement.", icon: I.bank },
      { t: "Reminders", d: "Overdue bills sorted by age, ready to follow up.", icon: I.bell },
    ],
  },
  {
    name: "Clients",
    body: "Every client, their bills and their balance in one ledger, with your standard fees ready to drop into the next bill.",
    cards: [
      { t: "Clients & ledger", d: "A running balance for every client.", icon: I.users },
      { t: "Fee schedule", d: "Your standard fees, ready to reuse.", icon: I.tag },
      { t: "Import data", d: "Bring clients and bills over from Excel.", icon: I.upload },
      { t: "Email accounts", d: "Send bills from your own email address.", icon: I.mail },
    ],
  },
  {
    name: "Insights",
    body: "Billed, collected, outstanding and TDS for the financial year, on one screen and in reports you can hand to your team.",
    cards: [
      { t: "Dashboard", d: "Your whole practice at a glance.", icon: I.grid },
      { t: "Reports", d: "Billing and collections over any period.", icon: I.chart },
      { t: "GST & TDS", d: "Totals ready for your filings.", icon: I.percent },
      { t: "Purchases", d: "Keep practice expenses alongside your bills.", icon: I.cart },
    ],
  },
];

export function Modules() {
  const [open, setOpen] = useState(0);
  const m = MODULES[open];
  return (
    <section className="sec modules" id="modules">
      <div className="sec-head" data-reveal>
        <p className="sec-eyebrow">Inside the app</p>
        <h2>Everything your practice needs, in one app</h2>
      </div>
      <div className="wrap modules__grid">
        <div className="modules__tabs" data-reveal>
          {MODULES.map((x, i) => (
            <div key={x.name} className={`mtab ${i === open ? "is-open" : ""}`}>
              <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)}>{x.name}</button>
              <div className="mtab__body"><div>
                <p>{x.body}</p>
                <a href="#demo" className="more">Book a demo {I.arrow}</a>
              </div></div>
            </div>
          ))}
        </div>
        <div className="modules__cards" key={m.name}>
          {m.cards.map((c, i) => (
            <article key={c.t} className={`mcard mcard--${i + 1}`} style={{ "--d": `${i * 70}ms` }}>
              <span className="mcard__ic">{c.icon}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Key points: tiles on a navy band ---------- */

const POINTS = [
  { t: "GST-ready bills", icon: I.bill },
  { t: "Fees and reimbursements apart", icon: I.split },
  { t: "TDS on every bill", icon: I.percent },
  { t: "Your bill numbering", icon: I.hash },
  { t: "Import from Excel", icon: I.upload },
  { t: "Payment tracking", icon: I.rupee },
  { t: "Overdue ageing", icon: I.bell },
  { t: "Client ledger", icon: I.book },
  { t: "Recurring bills", icon: I.repeat },
  { t: "Reports and dashboard", icon: I.chart },
];

export function KeyPoints() {
  return (
    <section className="points" id="why">
      <div className="points__head" data-reveal>
        <p className="sec-eyebrow">Why CBilling</p>
        <h2>Built for the way CS and CA practices bill</h2>
        <p>Everything a professional practice needs to bill clients, collect fees and stay ready for compliance.</p>
      </div>
      <div className="points__grid">
        {POINTS.map((p, i) => (
          <div key={p.t} className="point" data-reveal style={{ "--d": `${(i % 5) * 70}ms` }}>
            <span className="point__ic">{p.icon}</span>
            <h3>{p.t}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Demo form (landing page and contact page) ---------- */

const FORM_ENDPOINT = "https://ayvanfinserv.com/api/v1/submit";
const FORM_ACCESS_KEY = "4518729d-ff5d-4a02-a03d-5749252d2dd8";
const ROLES = ["Company Secretary", "Chartered Accountant", "Firm partner", "Staff / Accountant", "Other"];

export function DemoForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="form-done" role="status">
        <span className="form-done__ic">{I.check}</span>
        <h3>Thank you</h3>
        <p>We&apos;ve got your details and will get back to you within one working day.</p>
      </div>
    );
  }

  return (
    <form className="dform" action={FORM_ENDPOINT} method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={FORM_ACCESS_KEY} />
      <div className="dform__row">
        <label className="field">Name<span>*</span><input required name="name" autoComplete="name" /></label>
        <label className="field">Email<span>*</span><input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <div className="dform__row">
        <label className="field">Phone number<span>*</span><input required type="tel" name="phone" autoComplete="tel" placeholder="+91" /></label>
        <label className="field">City<span>*</span><input required name="city" autoComplete="address-level2" /></label>
      </div>
      <div className="dform__row">
        <label className="field">Firm name<input name="firm" autoComplete="organization" /></label>
        <label className="field">Bills raised per month
          <select name="volume" defaultValue="">
            <option value="">Choose a range</option>
            <option>Under 25</option><option>25 – 100</option><option>100 – 300</option><option>300+</option>
          </select>
        </label>
      </div>
      <fieldset className="chips">
        <legend>Your role<span>*</span></legend>
        {ROLES.map((r, i) => (
          <label key={r} className="chip"><input type="radio" name="role" value={r} required={i === 0} /><span>{r}</span></label>
        ))}
      </fieldset>
      <button type="submit" className="btn btn--primary btn--lg dform__submit" disabled={sending}>
        {sending ? "Sending…" : "Book my demo"}
      </button>
      {error && <p className="dform__error" role="alert">{error}</p>}
      <p className="dform__fine">We&apos;ll only use these details to arrange your demo.</p>
    </form>
  );
}

export function DemoSection() {
  return (
    <section className="sec demo" id="demo">
      <div className="wrap demo__grid">
        <div data-reveal>
          <h2>Book a free demo</h2>
          <p className="demo__sub">A 20-minute call to see how CBilling can work for your practice. Bring one Excel sheet and we&apos;ll show your own bills inside.</p>
          <DemoForm />
        </div>
        <div className="demo__art" data-reveal style={{ "--d": "120ms" }}>
          <img src="/Media/Images/Placeholders/demo.svg" alt="" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

const COLS = [
  { h: "Product", links: [["Features", "/#features"], ["How it works", "/#how"], ["Inside the app", "/#modules"], ["FAQ", "/#faq"]] },
  { h: "Features", links: [["GST-ready bills", "/#features"], ["Payments and TDS", "/#features"], ["Overdue reminders", "/#modules"], ["Reports", "/#modules"]] },
  { h: "Company", links: [["Contact", "/contact"], ["Book a demo", "/#demo"], ["Privacy Policy", "#"], ["Terms of Service", "#"]] },
];

export function SiteFooter() {
  return (
    <footer className="sfoot">
      <div className="wrap">
        <div className="sfoot__cols">
          {COLS.map((c) => (
            <div key={c.h}>
              <h3>{c.h}</h3>
              <ul>{c.links.map(([l, h]) => (<li key={l}><a href={h}>{l}</a></li>))}</ul>
            </div>
          ))}
        </div>
        <div className="sfoot__mid">
          <div>
            <Logo />
            <p className="sfoot__co">Triosphere</p>
            <p className="sfoot__addr">{I.pin} Ahmedabad, Gujarat</p>
          </div>
          <div className="sfoot__contact">
            <a href="tel:+910000000000">{I.phone} +91 00000 00000</a>
            <a href="mailto:hello@csbilling.in">{I.mail} hello@csbilling.in</a>
            <a href="/#demo" className="btn btn--dark">Book a free demo</a>
          </div>
        </div>
        <div className="sfoot__bottom">
          <p>© 2026 Triosphere · Proudly made in India</p>
          <nav><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="/contact">Contact</a></nav>
        </div>
      </div>
    </footer>
  );
}

export const ArrowIcon = I.arrow;
export const CheckIcon = I.check;
