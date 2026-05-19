export default function Eyebrow({ children, color = "var(--tsh-coral)", rule = true, style }) {
  return (
    <span style={{
      fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 12,
      letterSpacing: "0.18em", textTransform: "uppercase", color,
      display: "inline-flex", alignItems: "center", gap: 12, ...style,
    }}>
      {rule && <span style={{ width: 28, height: 1, background: "currentColor" }} />}
      {children}
    </span>
  );
}
