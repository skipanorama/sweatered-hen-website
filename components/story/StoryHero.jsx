import Eyebrow from "../Eyebrow";
import Script from "../Script";

export default function StoryHero() {
  return (
    <section style={{
      position: "relative",
      background: "var(--tsh-navy)",
      color: "var(--tsh-cream)",
      overflow: "hidden",
      minHeight: 520,
    }}>
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/photos/img-7306.jpeg)",
        backgroundSize: "cover", backgroundPosition: "center 35%",
      }} />
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(18,26,40,.45) 0%, rgba(18,26,40,.78) 100%)",
      }} />

      <div className="container" style={{
        position: "relative", padding: "140px 0 100px",
        display: "flex", flexDirection: "column", gap: 20, maxWidth: 980,
      }}>
        <Eyebrow color="var(--tsh-coral-soft)" rule>Our Story</Eyebrow>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(56px, 7.5vw, 112px)",
          lineHeight: 0.96, letterSpacing: "-0.012em",
          color: "var(--tsh-cream)", margin: 0, textWrap: "balance",
        }}>
          A small <span style={{ fontStyle: "italic", color: "var(--tsh-coral-soft)" }}>family kitchen</span>, grown into a neighbourhood.
        </h1>
        <Script color="var(--tsh-coral-soft)" size={36} rotate={-3} style={{ marginTop: 8 }}>
          — Andrea Harling, chef &amp; founder
        </Script>
      </div>
    </section>
  );
}
