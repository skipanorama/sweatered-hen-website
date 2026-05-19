import Eyebrow from "../Eyebrow";

const SERVICES = [
  {
    title: "Brunch",
    days: [
      { d: "Monday", t: "Closed", off: true },
      { d: "Tuesday", t: "Closed", off: true },
      { d: "Wednesday", t: "9am — 2pm" },
      { d: "Thursday", t: "9am — 2pm" },
      { d: "Friday", t: "9am — 2pm" },
      { d: "Saturday", t: "9am — 2pm" },
      { d: "Sunday", t: "9am — 2pm" },
    ],
  },
  {
    title: "Dinner Brunch",
    days: [
      { d: "Monday", t: "Closed", off: true },
      { d: "Tuesday", t: "Closed", off: true },
      { d: "Wednesday", t: "Closed", off: true },
      { d: "Thursday", t: "5pm — 9pm" },
      { d: "Friday", t: "5pm — 9pm" },
      { d: "Saturday", t: "5pm — 9pm" },
      { d: "Sunday", t: "Closed", off: true },
    ],
  },
  {
    title: "High Tea",
    days: [
      { d: "Monthly", t: "Second Sunday — 11am & 2pm seatings" },
      { d: "Reservations", t: "Open the 1st of each month" },
    ],
    note: "See the High Tea page for upcoming dates and to reserve.",
  },
];

export default function VisitHours() {
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ marginBottom: 56, maxWidth: 580 }}>
          <Eyebrow>Hours</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.6vw, 56px)", lineHeight: 1.05, color: "var(--fg-1)", margin: "20px 0 0", textWrap: "balance" }}>
            When the kitchen's on.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {SERVICES.map(s => (
            <div key={s.title} style={{
              background: "#FFFEF8", borderRadius: 8, padding: 32,
              border: "1px solid var(--line-soft)",
              boxShadow: "0 4px 12px rgba(27,38,56,.05)",
            }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--fg-1)", margin: "0 0 18px", lineHeight: 1.1 }}>{s.title}</h3>
              <div>
                {s.days.map(d => (
                  <div key={d.d} style={{
                    display: "grid", gridTemplateColumns: "1fr auto",
                    gap: 12, padding: "10px 0",
                    borderBottom: "1px dashed var(--line)",
                    fontFamily: "var(--font-body)", fontSize: 14,
                    color: d.off ? "var(--fg-3)" : "var(--fg-1)",
                  }}>
                    <span style={{ fontWeight: 500 }}>{d.d}</span>
                    <span style={{ fontFamily: "var(--font-body)" }}>{d.t}</span>
                  </div>
                ))}
              </div>
              {s.note && (
                <div style={{ marginTop: 16, fontFamily: "var(--font-body)", fontSize: 12, color: "var(--fg-3)", fontStyle: "italic" }}>
                  {s.note}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
