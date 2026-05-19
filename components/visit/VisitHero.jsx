import Eyebrow from "../Eyebrow";
import Script from "../Script";
import { IconPin, IconPhone } from "../Icons";

export default function VisitHero() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0 80px", borderBottom: "1px solid var(--line)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80, alignItems: "end" }}>
        <div>
          <Eyebrow>Visit</Eyebrow>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(56px, 7vw, 104px)",
            lineHeight: 0.96, letterSpacing: "-0.012em",
            color: "var(--fg-1)", margin: "20px 0 16px", textWrap: "balance",
          }}>
            On 17th Ave, west of <span style={{ fontStyle: "italic", color: "var(--tsh-coral)" }}>8th Street</span>.
          </h1>
          <Script color="var(--tsh-walnut)" size={30} rotate={-2} style={{ display: "inline-block", marginBottom: 20 }}>
            look for the navy awning
          </Script>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.55, color: "var(--fg-2)", margin: 0, maxWidth: 540 }}>
            Walk-ins always welcome. Reservations strongly recommended for weekend brunch and dinner brunch.
          </p>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <ContactRow icon={<IconPin/>} label="819 17th Avenue SW" sub="Calgary, Alberta — T2T 0A2" />
          <ContactRow icon={<IconPhone/>} label="587 · 387 · 7272" sub="hello@thesweateredhen.com" />
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, sub }) {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "44px 1fr", gap: 18,
      padding: "20px 24px", background: "#FFFEF8",
      border: "1px solid var(--line-soft)", borderRadius: 8, alignItems: "center",
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 999,
        background: "var(--tsh-navy)", color: "var(--tsh-cream)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>{icon}</div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--fg-1)", lineHeight: 1.15 }}>{label}</div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-3)", marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}
