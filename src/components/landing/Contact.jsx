"use client";

import { useEffect, useState } from "react";
import { Logo, Nav } from "./Landing";

const ic = {
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
};

const INFO = [
  { icon: ic.mail, label: "Email us", value: "hello@csbilling.in", href: "mailto:hello@csbilling.in" },
  { icon: ic.phone, label: "Call us", value: "+91 00000 00000", href: "tel:+910000000000" },
  { icon: ic.pin, label: "Office", value: "Ahmedabad, Gujarat" },
  { icon: ic.clock, label: "Hours", value: "Mon – Sat, 10 AM – 7 PM IST" },
];

const FORM_ENDPOINT = "https://ayvanfinserv.com/api/v1/submit";
const FORM_ACCESS_KEY = "4518729d-ff5d-4a02-a03d-5749252d2dd8";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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

  return (
    <main className="landing">
      <Nav />
      <section className="contact">
        <div className="contact__bg" aria-hidden />
        <div className="contact__grid">
          <div className="contact__intro">
            <p className="eyebrow rise" style={{ "--d": "0ms" }}>Contact</p>
            <h1 className="rise" style={{ "--d": "90ms" }}>Let&apos;s talk about<br />your practice</h1>
            <p className="rise" style={{ "--d": "180ms" }}>
              Whether you run a CS or CA practice, send us a sample of your current bills and we&apos;ll show you how they look in CS Billing.
              A real person replies within one working day.
            </p>
            <div className="c-list">
              {INFO.map((x, i) => {
                const Tag = x.href ? "a" : "div";
                return (
                  <Tag key={x.label} href={x.href} className="c-item rise" style={{ "--d": `${260 + i * 80}ms` }}>
                    <span className="c-item__ic">{x.icon}</span>
                    <span><small>{x.label}</small><b>{x.value}</b></span>
                  </Tag>
                );
              })}
            </div>
            <blockquote className="c-quote rise" style={{ "--d": "620ms" }}>
              &ldquo;We moved three years of Excel bills over in one afternoon. Bill numbers stayed exactly the same.&rdquo;
              <span>— A Company Secretary practice, Ahmedabad</span>
            </blockquote>
          </div>

          <div className="form rise" style={{ "--d": "320ms" }}>
            {sent ? (
              <div className="form__done">
                <span className="ok-badge">{ic.check}</span>
                <h2>Thank you</h2>
                <p>We&apos;ve got your message and will get back to you within one working day.</p>
              </div>
            ) : (
              <form action={FORM_ENDPOINT} method="POST" onSubmit={onSubmit}>
                <input type="hidden" name="access_key" value={FORM_ACCESS_KEY} />
                <h2>Book a demo</h2>
                <p className="mb-3" >Tell us a little about your CS or CA practice.</p>
                <br />
                <div className="form__row">
                  <label className="field">Full name<input required name="name" placeholder="Your full name" /></label>
                  <label className="field">Firm name<input name="firm" placeholder="Patel & Associates" /></label>
                </div>
                <div className="form__row">
                  <label className="field">Email<input required type="email" name="email" placeholder="you@firm.in" /></label>
                  <label className="field">Phone<input type="tel" name="phone" placeholder="+91 98765 43210" /></label>
                </div>
                <label className="field">Bills raised per month
                  <select name="volume" defaultValue="">
                    <option value="" disabled>Choose a range</option>
                    <option>Under 25</option><option>25 – 100</option><option>100 – 300</option><option>300+</option>
                  </select>
                </label>
                <label className="field">Message<textarea name="message" placeholder="Anything we should know before the call?" /></label>
                <button type="submit" className="btn btn--primary btn--lg" disabled={sending}>
                  {sending ? "Sending…" : "Send message"}
                </button>
                {error && <p className="form__fine" role="alert" style={{ color: "#c0392b" }}>{error}</p>}
                <p className="form__fine">We&apos;ll never share your details.</p>
              </form>
            )}
          </div>
        </div>
      </section>
      <footer className="mini-foot">
        <span>© 2026 Triosphere · Proudly made in India</span>
        <nav><a href="/#how">How it works</a><a href="/#features">Features</a><a href="#">Privacy Policy</a></nav>
        <Logo />
      </footer>
    </main>
  );
}
