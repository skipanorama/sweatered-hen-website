import Eyebrow from "../Eyebrow";

const STEPS = [
  { n: "01", title: "Tell us about it", body: "Send the form below with date, headcount, and what kind of event. We'll write back within one business day." },
  { n: "02", title: "Build the menu", body: "Andrea works with you on the menu — your favourites, dietary needs, the feel of the room. No template menus." },
  { n: "03", title: "Confirm & prep", body: "A 50% deposit holds the date. We cook fresh the morning of your event." },
  { n: "04", title: "We show up early", body: "Set-up, service if you've booked it, clean-up. Your day, our care." },
];

export default function CateringProcess() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 96, alignItems: "start" }}>
        <div style={{ position: "sticky", top: 120 }}>
          <Eyebrow>How it works</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.6vw, 56px)", lineHeight: 1.02, color: "var(--fg-1)", margin: "20px 0 0", textWrap: "balance", maxWidth: 360 }}>
            Four steps, three weeks of lead time.
          </h2>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {STEPS.map(s => (
            <div key={s.n} style={{
              display: "grid", gridTemplateColumns: "auto 1fr", gap: 32,
              padding: "32px 0", borderTop: "1px solid var(--line)",
              alignItems: "baseline",
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 56, color: "var(--tsh-coral)", lineHeight: 1, fontStyle: "italic" }}>{s.n}</div>
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--fg-1)", margin: "0 0 8px", lineHeight: 1.1 }}>{s.title}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.6, color: "var(--fg-2)", margin: 0, maxWidth: 480 }}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
