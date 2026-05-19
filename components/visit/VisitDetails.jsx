import Eyebrow from "../Eyebrow";

const DETAILS = [
  {
    title: "Parking",
    body: "Metered street parking on 17th Ave and the side streets, free after 6pm and on Sundays. The lot behind the building has 8 visitor spaces, two-hour limit. Calgary Parking app zone 3041.",
  },
  {
    title: "Transit",
    body: "We're a 7-minute walk from the 17 Ave SW MAX Yellow line stop. The 6, 7, and 304 buses all run within two blocks.",
  },
  {
    title: "Accessibility",
    body: "Step-free entrance off 17th. Accessible washroom on the main floor. The room is single-level — no stairs once you're inside. Service dogs warmly welcomed.",
  },
  {
    title: "Children",
    body: "Kids are part of the room. We have a small kids' menu, high chairs, and a quiet corner two-top near the window. We just ask: a strong indoor voice.",
  },
  {
    title: "Large Groups",
    body: "Tables of 7+ are by reservation only. Email us at hello@thesweateredhen.com — we'll fit you in and pre-set the table.",
  },
  {
    title: "Private Events",
    body: "We host buy-outs on Mondays and Tuesdays when we're normally closed. Showers, anniversaries, small weddings — see the Catering page.",
  },
];

export default function VisitDetails() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ marginBottom: 48, maxWidth: 580 }}>
          <Eyebrow>Good to Know</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.6vw, 56px)", lineHeight: 1.05, color: "var(--fg-1)", margin: "20px 0 0", textWrap: "balance" }}>
            A few practicalities, before you come.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--line)", borderLeft: "1px solid var(--line)" }}>
          {DETAILS.map(d => (
            <div key={d.title} style={{
              padding: "32px 36px",
              borderRight: "1px solid var(--line)",
              borderBottom: "1px solid var(--line)",
            }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--fg-1)", margin: "0 0 12px", lineHeight: 1.1 }}>{d.title}</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.6, color: "var(--fg-2)", margin: 0 }}>{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
