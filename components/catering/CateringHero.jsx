import Eyebrow from "../Eyebrow";

export default function CateringHero() {
  return (
    <section style={{ position: "relative", background: "var(--tsh-navy)", color: "var(--tsh-cream)", overflow: "hidden" }}>
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/photos/imgp0992.jpeg)",
        backgroundSize: "cover", backgroundPosition: "center 40%",
      }} />
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(18,26,40,.5) 0%, rgba(18,26,40,.8) 100%)",
      }} />
      <div className="container" style={{ position: "relative", padding: "140px 0 100px", maxWidth: 980 }}>
        <Eyebrow color="var(--tsh-coral-soft)">Catering</Eyebrow>
        <h1 style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(56px, 7.5vw, 112px)",
          lineHeight: 0.96, letterSpacing: "-0.012em",
          color: "var(--tsh-cream)", margin: "20px 0 24px", textWrap: "balance",
        }}>
          Bring TSH home, or to <span style={{ fontStyle: "italic", color: "var(--tsh-coral-soft)" }}>your event</span>.
        </h1>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.55, color: "rgba(244,236,216,.85)", margin: 0, maxWidth: 620 }}>
          Brunch trays, high-tea boxes, and full-service catering for showers, weddings, board meetings, and birthdays. Always Andrea's cooking, always done with care.
        </p>
      </div>
    </section>
  );
}
