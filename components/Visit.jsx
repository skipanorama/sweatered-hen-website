import Eyebrow from "./Eyebrow";
import Button from "./Button";
import { IconClock, IconPin, IconPhone } from "./Icons";

export default function Visit({ onReserve }) {
  const rows = [
    { icon: <IconPin/>, label: "Address", value: "819 17th Avenue SW", sub: "Calgary, Alberta — T2T 0A2" },
    { icon: <IconClock/>, label: "Hours", value: "Wed — Sun · 9am — 2pm", sub: "Dinner brunch Thu — Sat · 5pm — 9pm" },
    { icon: <IconPhone/>, label: "Get in touch", value: "587 · 387 · 7272", sub: "hello@thesweateredhen.com" },
  ];
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0", borderTop: "1px solid var(--line-soft)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80 }}>
        <div>
          <Eyebrow>Visit</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 5vw, 56px)", margin: "20px 0 28px", color: "var(--fg-1)", lineHeight: 1.05 }}>
            Find us on 17th Ave.
          </h2>
          <p style={{ fontSize: 16, color: "var(--fg-2)", maxWidth: 420, lineHeight: 1.55 }}>
            Walk-ins welcome, though we strongly recommend a reservation for weekend brunch and dinner service.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 12 }}>
            <Button variant="primary" onClick={onReserve}>Make a Reservation</Button>
            <Button variant="secondary">Order Online</Button>
          </div>
        </div>
        <div style={{ display: "grid", gap: 18 }}>
          {rows.map(r => (
            <div key={r.label} style={{
              display: "grid", gridTemplateColumns: "44px 1fr", gap: 18,
              padding: "22px 26px", background: "#FFFEF8",
              border: "1px solid var(--line-soft)", borderRadius: 8, alignItems: "center",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 999,
                background: "var(--tsh-navy)", color: "var(--tsh-cream)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{r.icon}</div>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--fg-3)" }}>{r.label}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--fg-1)", lineHeight: 1.15, marginTop: 2 }}>{r.value}</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-3)", marginTop: 2 }}>{r.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
