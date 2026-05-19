import Eyebrow from "../Eyebrow";
import Button from "../Button";

// Placeholder upcoming dates. Replace with real schedule.
const DATES = [
  { label: "Sun, Jun 14", status: "Open", spots: "12 spots · 11am · 8 spots · 2pm" },
  { label: "Sun, Jul 12", status: "Open", spots: "16 spots · 11am · 14 spots · 2pm" },
  { label: "Sun, Aug 9",  status: "Open", spots: "16 spots · 11am · 16 spots · 2pm" },
  { label: "Sun, Sep 13", status: "Coming soon", spots: "Reservations open Sep 1" },
];

export default function TeaDates({ onReserve }) {
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "start" }}>
        <div style={{ position: "sticky", top: 120 }}>
          <Eyebrow>Upcoming Sittings</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 4.4vw, 52px)", lineHeight: 1.05, color: "var(--fg-1)", margin: "20px 0 16px", textWrap: "balance", maxWidth: 360 }}>
            Pick a Sunday.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--fg-2)", lineHeight: 1.6, maxWidth: 360 }}>
            Reservations open on the 1st of each month and book out quickly. We hold half the seats for our newsletter — sign up at the bottom of any page.
          </p>
        </div>
        <div>
          {DATES.map((d, i) => (
            <div key={d.label} style={{
              display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24,
              alignItems: "center", padding: "26px 0",
              borderTop: i === 0 ? "1px solid var(--tsh-navy)" : "1px solid var(--line)",
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--fg-1)", minWidth: 180 }}>{d.label}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-3)" }}>{d.spots}</div>
              {d.status === "Open" ? (
                <Button variant="primary" size="sm" onClick={onReserve}>Reserve</Button>
              ) : (
                <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--fg-3)" }}>{d.status}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
