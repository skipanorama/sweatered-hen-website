import Tag from "../Tag";

const KEY = [
  { tone: "sage", label: "V", desc: "Vegetarian" },
  { tone: "sage", label: "VG", desc: "Vegan" },
  { tone: "sage", label: "GF", desc: "Gluten-free" },
  { tone: "sage", label: "DF", desc: "Dairy-free" },
  { tone: "coral", label: "Signature", desc: "A Sweatered Hen original" },
  { tone: "mustard", label: "Contains nuts", desc: "Tree nuts or peanuts present" },
];

export default function MenuKey() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "80px 0", borderTop: "1px solid var(--line)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 64, alignItems: "start" }}>
        <div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--tsh-coral)", fontWeight: 500 }}>Menu Key</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, color: "var(--fg-1)", margin: "12px 0 16px", lineHeight: 1.05, maxWidth: 320 }}>
            How to read the menu.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--fg-2)", maxWidth: 340, lineHeight: 1.6 }}>
            Tags on each dish call out diet, allergens, and our signature plates. Tell your server about anything we missed.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px 40px" }}>
          {KEY.map(k => (
            <div key={k.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Tag tone={k.tone}>{k.label}</Tag>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--fg-2)" }}>{k.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
