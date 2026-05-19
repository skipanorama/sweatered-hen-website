"use client";
import { useState } from "react";

const variants = {
  primary:   { background: "var(--tsh-navy)", color: "var(--tsh-cream)" },
  coral:     { background: "var(--tsh-coral)", color: "var(--tsh-cream)" },
  secondary: { background: "transparent", color: "var(--tsh-navy)", border: "1px solid var(--tsh-navy)" },
  onDark:    { background: "var(--tsh-cream)", color: "var(--tsh-navy)" },
  ghost:     { background: "transparent", color: "var(--tsh-navy)", padding: "8px 0", textDecoration: "underline", textUnderlineOffset: 4 },
};
const hoverFor = {
  primary:   { background: "var(--tsh-coral)" },
  coral:     { background: "var(--tsh-coral-deep)" },
  secondary: { background: "var(--tsh-navy)", color: "var(--tsh-cream)" },
  onDark:    { background: "var(--tsh-coral)", color: "var(--tsh-cream)" },
  ghost:     { color: "var(--tsh-coral)" },
};

export default function Button({ variant = "primary", size = "md", as: Tag = "button", children, style, ...rest }) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const base = {
    fontFamily: "var(--font-body)", fontWeight: 600,
    fontSize: size === "lg" ? 15 : size === "sm" ? 12 : 14,
    letterSpacing: "0.02em",
    padding: size === "lg" ? "16px 32px" : size === "sm" ? "9px 16px" : "13px 26px",
    borderRadius: 999, border: 0, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 10,
    textDecoration: "none",
    transition: "background 220ms var(--ease-soft), color 220ms var(--ease-soft), transform 120ms var(--ease-soft)",
    whiteSpace: "nowrap",
  };
  return (
    <Tag
      {...rest}
      style={{ ...base, ...variants[variant], ...(hover ? hoverFor[variant] : null), transform: press ? "scale(0.97)" : "none", ...style }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
    >
      {children}
    </Tag>
  );
}
