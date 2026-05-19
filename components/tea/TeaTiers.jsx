import Eyebrow from "../Eyebrow";

const TIERS = [
  {
    title: "Bottom — Savoury",
    items: [
      "Cucumber & dill crème fraîche, on white",
      "Coronation chicken, on raisin walnut",
      "Roast beef & horseradish, on rye",
      "Smoked salmon & lemon butter, on pumpernickel",
    ],
  },
  {
    title: "Middle — Scones",
    items: [
      "Buttermilk scone, plain",
      "Sultana & orange zest scone",
      "House strawberry preserves",
      "Clotted cream, lemon curd",
    ],
  },
  {
    title: "Top — Sweets",
    items: [
      "Victoria sponge, Saskatoon jam",
      "Lemon tart, candied peel",
      "Chocolate ganache pots",
      "Madeleines, fresh from the oven",
    ],
  },
];

export default function TeaTiers() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <Eyebrow rule={false}>The Three Tiers</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.6vw, 56px)", lineHeight: 1.02, color: "var(--fg-1)", margin: "16px auto 16px", maxWidth: 600, textWrap: "balance" }}>
            What's on the stand.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--fg-3)", margin: 0 }}>
            Menu rotates monthly. This is a representative sitting.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {TIERS.map(t => (
            <div key={t.title} style={{
              background: "var(--paper)", padding: 36, borderRadius: 8,
              border: "1px solid var(--line-soft)",
              boxShadow: "0 4px 12px rgba(27,38,56,.06)",
            }}>
              <div style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--tsh-coral)" }}>{t.title.split(" — ")[0]}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--fg-1)", margin: "10px 0 24px", lineHeight: 1.1 }}>{t.title.split(" — ")[1]}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14 }}>
                {t.items.map(i => (
                  <li key={i} style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, color: "var(--fg-2)", paddingLeft: 16, position: "relative" }}>
                    <span aria-hidden style={{ position: "absolute", left: 0, top: 8, width: 6, height: 1, background: "var(--tsh-coral)" }} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
