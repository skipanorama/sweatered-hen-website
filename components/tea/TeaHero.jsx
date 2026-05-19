import Eyebrow from "../Eyebrow";
import Script from "../Script";

export default function TeaHero() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0 80px", borderBottom: "1px solid var(--line)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 80, alignItems: "center" }}>
        <div>
          <Eyebrow>Once a Month</Eyebrow>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(52px, 6.8vw, 96px)",
            lineHeight: 0.98, letterSpacing: "-0.012em",
            color: "var(--fg-1)", margin: "20px 0 16px", textWrap: "balance",
          }}>
            High Tea <span style={{ fontStyle: "italic", color: "var(--tsh-coral)" }}>at the Hen</span>.
          </h1>
          <Script color="var(--tsh-walnut)" size={32} rotate={-2} style={{ marginBottom: 24, display: "inline-block" }}>
            second Sunday, every month
          </Script>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "var(--fg-2)", margin: 0, maxWidth: 520 }}>
            A proper three-tier service: finger sandwiches, scones with house preserves and clotted cream, sweets, and your choice of loose-leaf tea. Two seatings, eleven and two.
          </p>
        </div>
        <div style={{ position: "relative" }}>
          <img src="/photos/img-5663.jpeg" alt="" style={{
            width: "100%", aspectRatio: "4 / 5", objectFit: "cover",
            borderRadius: 8, boxShadow: "0 16px 48px rgba(139,90,53,.20)",
          }}/>
          <div style={{
            position: "absolute", top: 24, left: -28,
            background: "var(--tsh-coral)", color: "var(--tsh-cream)",
            padding: "16px 22px", borderRadius: 999,
            fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13,
            letterSpacing: "0.12em", textTransform: "uppercase",
            boxShadow: "0 12px 32px rgba(217,78,69,.3)",
          }}>$58 / guest</div>
        </div>
      </div>
    </section>
  );
}
