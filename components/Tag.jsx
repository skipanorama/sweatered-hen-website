const tones = {
  coral:   { background: "rgba(217,78,69,.12)", color: "var(--tsh-coral-deep)" },
  sage:    { background: "rgba(107,122,90,.18)", color: "#4D5A40" },
  navy:    { background: "rgba(27,38,56,.08)", color: "var(--tsh-navy)" },
  mustard: { background: "rgba(201,146,59,.16)", color: "#7A5818" },
  onDark:  { background: "rgba(244,236,216,.12)", color: "var(--tsh-cream)" },
};

export default function Tag({ tone = "coral", children, style }) {
  return (
    <span style={{
      display: "inline-block",
      fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 10,
      letterSpacing: "0.12em", textTransform: "uppercase",
      padding: "4px 10px", borderRadius: 999, ...tones[tone], ...style,
    }}>{children}</span>
  );
}
