import Eyebrow from "../Eyebrow";

const FACTS = [
  { label: "Duration", value: "~ 90 min" },
  { label: "Seatings", value: "11am · 2pm" },
  { label: "Reservation", value: "Required" },
  { label: "Children", value: "Welcome (under 12 — $32)" },
];

export default function TeaService() {
  return (
    <section style={{ background: "var(--paper)", padding: "100px 0" }}>
      <div className="container" style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
        <Eyebrow rule={false}>The Service</Eyebrow>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 4.4vw, 52px)", lineHeight: 1.05, color: "var(--fg-1)", margin: "16px 0 28px", textWrap: "balance" }}>
          We slow down the room, light the candles, and bring out the good silver.
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--fg-2)", margin: "0 auto 48px", maxWidth: 640 }}>
          High Tea at the Hen is a touch of ceremony in a room that knows how to host it. Andrea's mother's recipes, our regular team, and the kind of afternoon that asks you to leave your phone face-down.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, paddingTop: 36, borderTop: "1px solid var(--line)" }}>
          {FACTS.map(f => (
            <div key={f.label}>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--fg-3)" }}>{f.label}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--fg-1)", marginTop: 8, lineHeight: 1.1 }}>{f.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
