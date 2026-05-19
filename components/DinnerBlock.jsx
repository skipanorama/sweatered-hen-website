import Eyebrow from "./Eyebrow";
import Button from "./Button";
import Script from "./Script";

export default function DinnerBlock({ onReserve }) {
  return (
    <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 80, alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <img src="/photos/dinner-cocktail.jpeg" alt="" style={{
            width: "100%", aspectRatio: "4 / 5", objectFit: "cover",
            borderRadius: 8, boxShadow: "0 24px 60px rgba(0,0,0,.4)",
          }}/>
          <Script color="var(--tsh-coral-soft)" size={42} rotate={-4} style={{
            position: "absolute", top: -10, right: -16, transform: "rotate(-6deg)",
            background: "var(--tsh-navy)", padding: "6px 14px", borderRadius: 6,
          }}>
            soft glow, curated tunes
          </Script>
        </div>
        <div>
          <Eyebrow color="var(--tsh-coral-soft)">Not Only Brunch</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5.5vw, 72px)",
            lineHeight: 1, letterSpacing: "-0.008em",
            color: "var(--tsh-cream)", margin: "20px 0 24px", textWrap: "balance",
          }}>
            Join us for <span style={{ fontStyle: "italic", color: "var(--tsh-coral-soft)" }}>dinner brunch</span>.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "#D9CFB7", maxWidth: 480, margin: "0 0 32px" }}>
            As the day unwinds, your favourite brunch dishes return under a new light. Andrea's signature plates, a thoughtful list of local beers, wines and cocktails, and a soft glow that asks you to stay a second hour.
          </p>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Button variant="coral" onClick={onReserve}>Reserve an Evening Table</Button>
            <Button variant="ghost" style={{ color: "var(--tsh-cream)" }}>See the bar menu</Button>
          </div>
          <div style={{ display: "flex", gap: 40, marginTop: 48, paddingTop: 32, borderTop: "1px solid rgba(244,236,216,.15)" }}>
            <div><div style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "var(--tsh-coral-soft)" }}>Thu — Sat</div><div style={{ fontSize: 13, color: "#D9CFB7", marginTop: 4 }}>Dinner brunch service</div></div>
            <div><div style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "var(--tsh-coral-soft)" }}>5pm — 9pm</div><div style={{ fontSize: 13, color: "#D9CFB7", marginTop: 4 }}>Last seating 8:30pm</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
