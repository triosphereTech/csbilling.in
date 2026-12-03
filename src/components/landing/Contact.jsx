"use client";

import { useEffect } from "react";
import { Nav } from "./Landing";
import { DemoForm, SiteFooter } from "./Blocks";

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


export default function Contact() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="landing">
      <Nav />
      <section className="contact">
        <div className="wrap contact__grid">
          <div className="contact__intro">
            <p className="eyebrow rise" style={{ "--d": "0ms" }}>Contact</p>
            <h1 className="rise" style={{ "--d": "80ms" }}>Let&apos;s talk about your practice</h1>
            <p className="rise" style={{ "--d": "160ms" }}>
              Whether you run a CS or CA practice, send us a sample of your current bills and we&apos;ll show you how they look in CBilling.
              A real person replies within one working day.
            </p>
            <div className="c-list">
              {INFO.map((x, i) => {
                const Tag = x.href ? "a" : "div";
                return (
                  <Tag key={x.label} href={x.href} className="c-item rise" style={{ "--d": `${240 + i * 70}ms` }}>
                    <span className="c-item__ic">{x.icon}</span>
                    <span><small>{x.label}</small><b>{x.value}</b></span>
                  </Tag>
                );
              })}
            </div>
            <blockquote className="c-quote rise" style={{ "--d": "560ms" }}>
              &ldquo;We moved three years of Excel bills over in one afternoon. Bill numbers stayed exactly the same.&rdquo;
              <span>— A Company Secretary practice, Ahmedabad</span>
            </blockquote>
          </div>

          <div className="form-card rise" style={{ "--d": "240ms" }}>
            <h2>Book a demo</h2>
            <p>Tell us a little about your CS or CA practice.</p>
            <DemoForm />
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
