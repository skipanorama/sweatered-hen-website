import Script from "./Script";

const cols = [
  { h: "Visit", items: ["Brunch", "Dinner brunch", "High tea", "From the bar"] },
  { h: "Plan", items: ["Reservations", "Order online", "Gift cards", "Catering"] },
  { h: "Hello", items: ["819 17th Ave SW", "Calgary, Alberta", "587 · 387 · 7272", "hello@thesweateredhen.com"] },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--tsh-navy-deep)", color: "var(--tsh-cream)", padding: "72px 0 32px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr", gap: 56, paddingBottom: 56, borderBottom: "1px solid rgba(244,236,216,.12)" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src="/logo-cream.png" alt="" style={{ width: 56, height: 56 }}/>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22, lineHeight: 1 }}>The Sweatered Hen</div>
                <Script size={22} color="var(--tsh-coral-soft)" style={{ marginTop: 4, display: "block" }}>on 17th Ave.</Script>
              </div>
            </div>
            <p style={{ marginTop: 24, fontSize: 14, lineHeight: 1.6, color: "rgba(244,236,216,.7)", maxWidth: 320 }}>
              A neighbourhood brunch built on comfort, warmth, nostalgia and deliciousness.
            </p>
          </div>
          {cols.map(col => (
            <div key={col.h}>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--tsh-coral-soft)", marginBottom: 18 }}>{col.h}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
                {col.items.map(i => <li key={i} style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(244,236,216,.85)" }}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 28, fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(244,236,216,.5)" }}>
          <div>© 2026 The Sweatered Hen · Calgary</div>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#">Instagram</a>
            <a href="#">Privacy</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
