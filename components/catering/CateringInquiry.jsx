"use client";
import { useState } from "react";
import Button from "../Button";
import Eyebrow from "../Eyebrow";

const inputStyle = {
  fontFamily: "var(--font-body)", fontSize: 14,
  padding: "12px 14px", borderRadius: 4,
  border: "1px solid var(--line)", background: "#FFFEF8",
  color: "var(--fg-1)", outline: "none", width: "100%",
};

function Field({ label, children, span = 1 }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 8, gridColumn: `span ${span}` }}>
      <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--fg-3)" }}>{label}</span>
      {children}
    </label>
  );
}

export default function CateringInquiry() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "140px 0", textAlign: "center" }}>
        <div className="container">
          <Eyebrow color="var(--tsh-coral-soft)" rule={false}>Inquiry sent</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.6vw, 56px)", margin: "16px auto 16px", maxWidth: 700, lineHeight: 1.05 }}>
            Thanks. We'll be in touch within one business day.
          </h2>
          <p style={{ fontSize: 16, color: "rgba(244,236,216,.8)", margin: 0 }}>
            Meanwhile — if it's urgent, call us at 587 · 387 · 7272.
          </p>
        </div>
      </section>
    );
  }
  return (
    <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "120px 0" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80, alignItems: "start" }}>
        <div>
          <Eyebrow color="var(--tsh-coral-soft)">Get a Quote</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.8vw, 60px)", lineHeight: 1.02, color: "var(--tsh-cream)", margin: "20px 0 24px", textWrap: "balance" }}>
            Tell us what you're planning.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.6, color: "rgba(244,236,216,.8)", margin: 0, maxWidth: 380 }}>
            The more detail you can share, the faster we can write back with a real menu and a real price.
          </p>
          <div style={{ marginTop: 40, paddingTop: 24, borderTop: "1px solid rgba(244,236,216,.15)" }}>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--tsh-coral-soft)", marginBottom: 8 }}>Prefer to call?</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--tsh-cream)" }}>587 · 387 · 7272</div>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{
          background: "var(--paper)", color: "var(--fg-1)",
          padding: 36, borderRadius: 8,
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18,
        }}>
          <Field label="Your name"><input style={inputStyle} placeholder="Andrea Harling" required /></Field>
          <Field label="Email"><input style={inputStyle} type="email" placeholder="you@example.com" required /></Field>
          <Field label="Phone"><input style={inputStyle} type="tel" placeholder="587 · 555 · 0123" /></Field>
          <Field label="Event date"><input style={inputStyle} type="date" required /></Field>
          <Field label="Headcount"><input style={inputStyle} type="number" min="1" placeholder="40" required /></Field>
          <Field label="Event type">
            <select style={inputStyle} defaultValue="">
              <option value="" disabled>Pick one…</option>
              <option>Brunch tray</option>
              <option>High-tea box</option>
              <option>Wedding</option>
              <option>Corporate</option>
              <option>Birthday / shower</option>
              <option>Other</option>
            </select>
          </Field>
          <Field label="Tell us more" span={2}>
            <textarea style={{ ...inputStyle, minHeight: 120, resize: "vertical", fontFamily: "var(--font-body)" }} placeholder="Theme, dietary needs, venue, anything we should know." />
          </Field>
          <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
            <Button variant="primary" size="lg" as="button" type="submit">Send Inquiry</Button>
          </div>
        </form>
      </div>
    </section>
  );
}
