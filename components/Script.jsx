export default function Script({ children, color = "var(--tsh-coral)", size = 36, rotate = 0, style }) {
  return (
    <span style={{
      fontFamily: "var(--font-script)", color, fontSize: size, lineHeight: 1, display: "inline-block",
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      transformOrigin: "left center", ...style,
    }}>
      {children}
    </span>
  );
}
