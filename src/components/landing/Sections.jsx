"use client";

import { Fragment, useState } from "react";

/* ---------- icons ---------- */

const s = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
const I = {
  upload: <svg {...s}><path d="M12 16V4m0 0-4 4m4-4 4 4" /><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></svg>,
  bill: <svg {...s}><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></svg>,
  send: <svg {...s}><path d="M21 3 10 14" /><path d="m21 3-7 18-4-7-7-4z" /></svg>,
  rupee: <svg {...s}><path d="M7 4h11M7 9h11M7 4c6 0 7 5 0 5h-1l8 11" /></svg>,
  bell: <svg {...s}><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z" /><path d="M10 21h4" /></svg>,
  chart: <svg {...s}><path d="M4 4v16h16" /><path d="m8 14 3-3 3 3 5-6" /></svg>,
  users: <svg {...s}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></svg>,
  hash: <svg {...s}><path d="M5 9h15M4 15h15M10 3 8 21M16 3l-2 18" /></svg>,
  shield: <svg {...s}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>,
  check: <svg {...s} strokeWidth={2.4}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  x: <svg {...s} strokeWidth={2.2}><path d="M6 6l12 12M18 6 6 18" /></svg>,
  arrow: <svg {...s} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
};

function Head({ eyebrow, title, sub }) {
  return (
    <div className="sec-head" data-reveal>
      {eyebrow && <p className="sec-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

/* ---------- 1. Loop: six steps with animated dashed connectors ---------- */

const LOOP = [
  { icon: I.upload, t: "Bring your Excel once", b: "Import clients and past bills. Bill numbers, dates and amounts stay exactly as they were." },
  { icon: I.bill, t: "Raise a GST-ready bill", b: "Professional fees and reimbursements at actuals on one bill, numbered the way your practice already does it." },
  { icon: I.send, t: "Send it to the client", b: "Download a clean PDF or email it directly. Every bill is stored against the client ledger." },
  { icon: I.rupee, t: "Record payment and TDS", b: "Match receipts to bills. TDS, part-payments and balances update the moment you save." },
  { icon: I.bell, t: "Follow up on what's overdue", b: "Ageing buckets show who is late and by how long. Send a polite reminder in one click." },
  { icon: I.chart, t: "Know where you stand", b: "Billed, collected, outstanding and TDS for the year, on one screen, ready for month end." },
];

export function Loop() {
  return (
    <section className="sec loop" id="how-it-flows">
      <Head eyebrow="The workflow" title="One flow, six steps, every month" sub="CS Billing does one job and does it fully: from the bill you raise to the rupee you collect." />
      <div className="loop__grid">
        {LOOP.map((x, i) => (
          <Fragment key={x.t}>
            {i === 3 && <div className="loop__turn" aria-hidden><i /><i /><i /></div>}
            <article className="card loop__card" data-reveal style={{ "--d": `${i * 90}ms` }}>
              <div className="card__top">
                <span className="ic">{x.icon}</span>
                <span className="step-no">Step {String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{x.t}</h3>
              <p>{x.b}</p>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

/* ---------- 2. Features bento ---------- */

export function Features() {
  return (
    <section className="sec feats" id="features">
      <Head eyebrow="Features" title="Everything a CS or CA practice bills for, in one place" sub="Built around audit, tax and compliance fees, reimbursements and TDS, not retail invoices." />
      <div className="bento">
        <article className="card bento__a" data-reveal>
          <span className="ic">{I.bill}</span>
          <h3>Bills that look like yours</h3>
          <p>Your letterhead, your numbering series, fees and reimbursements kept separate so GST is only charged where it applies.</p>
          <div className="demo-bill">
            <div className="demo-bill__head"><b>CIPA/2026-27/060</b><span>27 Nov 2026</span></div>
            <div className="demo-bill__row"><span>Annual filing FY 2025-26</span><b>₹15,000</b></div>
            <div className="demo-bill__row"><span>ROC fees <em>reimbursement</em></span><b>₹1,200</b></div>
            <div className="demo-bill__row"><span>GST @ 18% on fees</span><b>₹2,700</b></div>
            <div className="demo-bill__total"><span>Total payable</span><b>₹18,900</b></div>
          </div>
        </article>

        <article className="card bento__b" data-reveal style={{ "--d": "90ms" }}>
          <span className="ic">{I.users}</span>
          <h3>Every client on one screen</h3>
          <p>See who has paid and who hasn&apos;t, without opening five spreadsheets.</p>
          <ul className="demo-list">
            {[["Mehta Industries", "Paid", "ok"], ["Shah Textiles Pvt Ltd", "Paid", "ok"], ["Rao Pharma LLP", "₹57,846 due", "due"], ["Desai Exports", "Paid", "ok"]].map(([n, v, c]) => (
              <li key={n}><span className={`dot dot--${c}`}>{c === "ok" ? I.check : null}</span><b>{n}</b><span className={`pill pill--${c}`}>{v}</span></li>
            ))}
          </ul>
        </article>

        <article className="card bento__c" data-reveal style={{ "--d": "60ms" }}>
          <span className="ic">{I.rupee}</span>
          <h3>Payments and TDS, reconciled</h3>
          <p>Record full or part payments. TDS is tracked per bill and totalled for the year, ready for 26AS matching.</p>
        </article>

        <article className="card bento__d" data-reveal style={{ "--d": "120ms" }}>
          <span className="ic">{I.bell}</span>
          <h3>Overdue ageing</h3>
          <p>0–30, 31–60, 61–90 and 90+ days. Know exactly where to follow up.</p>
          <div className="demo-age">
            {[["0–30", 10, "b"], ["31–60", 6, "a"], ["61–90", 24, "o"], ["90+", 100, "r"]].map(([l, w, c]) => (
              <div key={l}><span>{l}</span><i><em className={`age--${c}`} style={{ "--w": `${w}%` }} /></i></div>
            ))}
          </div>
        </article>

        <article className="card bento__e" data-reveal style={{ "--d": "180ms" }}>
          <span className="ic">{I.hash}</span>
          <h3>Your numbering, untouched</h3>
          <p>Financial-year series that continue from your last Excel bill. No gaps, no duplicates.</p>
        </article>

        <article className="card bento__f" data-reveal style={{ "--d": "240ms" }}>
          <span className="ic">{I.shield}</span>
          <h3>Your data stays yours</h3>
          <p>Export everything to Excel any time. Encrypted, backed up daily, never shared.</p>
        </article>
      </div>
    </section>
  );
}

/* ---------- 3. Comparison ---------- */

const ROWS = [
  ["Professional fees and reimbursements on one bill", "manual", "partial", "yes"],
  ["Keeps your existing bill numbering", "yes", "no", "yes"],
  ["TDS tracked per bill", "manual", "partial", "yes"],
  ["Overdue ageing and reminders", "no", "partial", "yes"],
  ["Import past bills from Excel", "—", "partial", "yes"],
  ["Set up in an afternoon", "yes", "no", "yes"],
];

function Mark({ v }) {
  if (v === "yes") return <span className="mk mk--yes">{I.check}</span>;
  if (v === "no") return <span className="mk mk--no">{I.x}</span>;
  if (v === "partial") return <span className="mk-t">Partly</span>;
  if (v === "manual") return <span className="mk-t">By hand</span>;
  return <span className="mk-t">{v}</span>;
}

export function Compare() {
  return (
    <section className="sec compare" id="compare">
      <Head eyebrow="Why CS Billing" title="Made for CS and CA practices, not a shop counter" sub="How it compares with what most CS and CA practices use today." />
      <div className="card compare__table" data-reveal>
        <div className="compare__row compare__row--head">
          <span />
          <span>Excel / Word</span>
          <span>Generic accounting software</span>
          <span className="hl">CS Billing</span>
        </div>
        {ROWS.map(([label, a, b, c]) => (
          <div key={label} className="compare__row">
            <span>{label}</span>
            <span><Mark v={a} /></span>
            <span><Mark v={b} /></span>
            <span className="hl"><Mark v={c} /></span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 4. FAQ ---------- */

const FAQS = [
  ["Can I keep my current bill numbers?", "Yes. When you import from Excel, every bill keeps its original number, and new bills continue from your last one in the same financial-year series."],
  ["How do I move my existing data in?", "Upload your Excel file, match the columns once, review, and import. Most practices finish in under an hour. We can also do it for you during the demo."],
  ["Does it handle GST and reimbursements correctly?", "GST is applied only to professional fees. Reimbursements at actuals (ROC fees, government challans, stamp duty and so on) are shown separately and are not taxed."],
  ["How is TDS recorded?", "When you record a payment, enter the TDS deducted. It is tracked per bill and totalled per client and per year, so matching with Form 26AS is simple."],
  ["Is my client data safe?", "Data is encrypted in transit and at rest, backed up daily, and never shared. You can export everything to Excel whenever you like."],
  ["Who is CS Billing for?", "Company Secretaries and Chartered Accountants in practice, from solo professionals to firms with a team, who bill clients for audit, tax, compliance and advisory work."],
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec faq" id="faq">
      <Head eyebrow="FAQ" title="Questions CS and CA practices ask us" />
      <div className="faq__list" data-reveal>
        {FAQS.map(([q, a], i) => (
          <div key={q} className={`faq__item ${open === i ? "is-open" : ""}`}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{q}</span><i aria-hidden />
            </button>
            <div className="faq__a"><div><p>{a}</p></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export const CheckIcon = I.check;
export const ArrowIcon = I.arrow;
