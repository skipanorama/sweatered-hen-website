import Button from "../Button";
import Eyebrow from "../Eyebrow";

export default function VisitCTA({ onReserve }) {
  return (
    <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "100px 0", textAlign: "center" }}>
      <div className="container" style={{ maxWidth: 680, margin: "0 auto" }}>
        <Eyebrow color="var(--tsh-coral-soft)" rule={false}>Now that you know the way</Eyebrow>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: 1.05, margin: "16px 0 28px", textWrap: "balance" }}>
          Save yourself a good seat.
        </h2>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Button variant="coral" size="lg" onClick={onReserve}>Make a Reservation</Button>
          <Button variant="onDark" size="lg">Order Online</Button>
        </div>
      </div>
    </section>
  );
}
