import Button from "../Button";
import Eyebrow from "../Eyebrow";

export default function TeaCTA({ onReserve }) {
  return (
    <section style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "100px 0", textAlign: "center" }}>
      <div className="container" style={{ maxWidth: 680, margin: "0 auto" }}>
        <Eyebrow color="var(--tsh-coral-soft)" rule={false}>Make it a Tradition</Eyebrow>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: 1.05, margin: "16px 0 24px", textWrap: "balance" }}>
          A monthly Sunday, set aside for the people you love.
        </h2>
        <Button variant="coral" size="lg" onClick={onReserve}>Reserve a Tea Service</Button>
      </div>
    </section>
  );
}
