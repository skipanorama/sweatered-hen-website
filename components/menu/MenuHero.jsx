import Eyebrow from "../Eyebrow";
import Script from "../Script";

export default function MenuHero() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0 60px", borderBottom: "1px solid var(--line)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 80, alignItems: "end" }}>
        <div>
          <Eyebrow>The Menu</Eyebrow>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(56px, 7vw, 104px)",
            lineHeight: 0.96, letterSpacing: "-0.012em",
            color: "var(--fg-1)", margin: "20px 0 24px", textWrap: "balance",
          }}>
            What we're <span style={{ fontStyle: "italic", color: "var(--tsh-coral)" }}>serving</span>.
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.55, color: "var(--fg-2)", margin: 0, maxWidth: 560 }}>
            Three menus, one kitchen. Brunch is our daily service, high tea returns once a month, and the bar pours all day, every day.
          </p>
        </div>
        <div style={{ display: "grid", gap: 14, textAlign: "right" }}>
          <Script color="var(--tsh-coral)" size={42} rotate={-3} style={{ display: "inline-block", justifySelf: "end" }}>updated weekly</Script>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-3)" }}>
            Allergies or dietary needs? Tell your server — we'll work around almost anything.
          </div>
        </div>
      </div>
    </section>
  );
}
