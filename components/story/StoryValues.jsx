import Eyebrow from "../Eyebrow";

const VALUES = [
  {
    label: "Heritage",
    title: "Recipes that come from somewhere",
    body: "Ganny's biscuits, Harling maple sausage, the things Andrea grew up with. They aren't seasonal specials — they're the spine of the menu.",
  },
  {
    label: "In‑House",
    title: "Made by hand, in our own kitchen",
    body: "Sausage ground here. Bread baked here. Preserves cooked here. The list of things we don't make ourselves is shorter than the list of things we do.",
  },
  {
    label: "Local",
    title: "From Alberta farms to your plate",
    body: "We've worked with the same producers since 2019 — Innisfail beef, Saskatchewan maple, eggs from a co‑op an hour east. Their names belong on the menu next to ours.",
  },
  {
    label: "Hospitality",
    title: "A neighbourhood, not a transaction",
    body: "We learn names. We remember birthdays. We pour the second coffee before you ask. The cooking is the easy part — the welcome is the work.",
  },
];

export default function StoryValues() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <Eyebrow rule={false}>What We Believe</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.6vw, 56px)",
            lineHeight: 1.02, color: "var(--fg-1)", margin: "16px auto 0",
            maxWidth: 700, textWrap: "balance",
          }}>
            Four things shape every plate we send out.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderTop: "1px solid var(--line)", borderLeft: "1px solid var(--line)" }}>
          {VALUES.map(v => (
            <div key={v.label} style={{
              padding: "44px 40px",
              borderRight: "1px solid var(--line)",
              borderBottom: "1px solid var(--line)",
              background: "var(--paper-warm)",
            }}>
              <div style={{
                fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 11,
                letterSpacing: "0.18em", textTransform: "uppercase",
                color: "var(--tsh-coral)", marginBottom: 18,
              }}>{v.label}</div>
              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 30, lineHeight: 1.1,
                color: "var(--fg-1)", margin: "0 0 14px",
                textWrap: "balance",
              }}>{v.title}</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.6, color: "var(--fg-2)", margin: 0, maxWidth: 460 }}>
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
