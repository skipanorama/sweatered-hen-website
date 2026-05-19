import Button from "../Button";
import Eyebrow from "../Eyebrow";

export default function MenuCTA({ onReserve }) {
  return (
    <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "100px 0" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "center" }}>
        <div>
          <Eyebrow color="var(--tsh-coral-soft)">Ready to Eat</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.4vw, 56px)",
            lineHeight: 1.02, letterSpacing: "-0.005em",
            color: "var(--tsh-cream)", margin: "16px 0 0", textWrap: "balance", maxWidth: 640,
          }}>
            Book a table, or take it home — we'll save the biscuits warm.
          </h2>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button variant="coral" size="lg" onClick={onReserve}>Make a Reservation</Button>
          <Button variant="onDark" size="lg">Order Online</Button>
        </div>
      </div>
    </section>
  );
}
