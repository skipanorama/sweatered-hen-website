import Button from "../Button";
import Eyebrow from "../Eyebrow";
import Script from "../Script";

export default function StoryCTA({ onReserve }) {
  return (
    <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/photos/img-7306.jpeg)",
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.18, mixBlendMode: "luminosity",
      }} />
      <div className="container" style={{ position: "relative", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
        <Eyebrow color="var(--tsh-coral-soft)" rule={false}>Pull up a chair</Eyebrow>
        <h2 style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(42px, 5.4vw, 72px)",
          lineHeight: 1, letterSpacing: "-0.008em",
          color: "var(--tsh-cream)", margin: "20px 0 28px", textWrap: "balance",
        }}>
          The best part of our story is <span style={{ fontStyle: "italic", color: "var(--tsh-coral-soft)" }}>you in it</span>.
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.6, color: "rgba(244,236,216,.85)", margin: "0 auto 36px", maxWidth: 520 }}>
          Reservations through our site, walk‑ins always welcome. We'll save you a good seat.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Button variant="coral" size="lg" onClick={onReserve}>Make a Reservation</Button>
          <Button variant="onDark" size="lg">See the menu</Button>
        </div>
        <Script color="var(--tsh-coral-soft)" size={32} style={{ marginTop: 28, display: "inline-block" }}>
          see you soon —
        </Script>
      </div>
    </section>
  );
}
