export default function AddressMarquee({ dark = false }) {
  const item = (k) => (
    <span key={k} style={{ display: "inline-flex", alignItems: "center" }}>
      <span>819 17th Ave SW</span>
      <span aria-hidden style={{ margin: "0 14px", opacity: 0.5 }}>✦</span>
      <span>Calgary, Alberta</span>
      <span aria-hidden style={{ margin: "0 14px", opacity: 0.5 }}>✦</span>
    </span>
  );
  const items = Array.from({ length: 8 }).map((_, i) => item(i));
  return (
    <div style={{
      background: dark ? "var(--tsh-navy)" : "var(--tsh-cream)",
      color: dark ? "var(--tsh-cream)" : "var(--tsh-navy)",
      borderTop: dark ? "0" : "1px solid var(--line-soft)",
      borderBottom: dark ? "0" : "1px solid var(--line-soft)",
      overflow: "hidden", padding: "12px 0",
      fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 12,
      letterSpacing: "0.16em", textTransform: "uppercase",
    }}>
      <div style={{ display: "inline-flex", whiteSpace: "nowrap", animation: "tsh-marquee 40s linear infinite" }}>
        {items}{items}
      </div>
    </div>
  );
}
