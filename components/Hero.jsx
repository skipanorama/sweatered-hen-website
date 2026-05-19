import Button from "./Button";
import Eyebrow from "./Eyebrow";
import Script from "./Script";
import { ArrowRight } from "./Icons";

export default function Hero({ onReserve }) {
  return (
    <section style={{ position: "relative", background: "var(--tsh-navy)", color: "var(--tsh-cream)", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/photos/imgp1106.jpeg)",
        backgroundSize: "cover", backgroundPosition: "center 30%",
      }} aria-hidden />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(18,26,40,.55) 0%, rgba(18,26,40,.30) 40%, rgba(18,26,40,.78) 100%)",
      }} aria-hidden />

      <div className="container" style={{
        position: "relative", padding: "120px 0 100px",
        display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", gap: 48,
        minHeight: 640,
      }}>
        <div>
          <Eyebrow color="var(--tsh-coral-soft)" rule>Comfort · Warmth · Deliciousness</Eyebrow>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(64px, 9vw, 132px)",
            lineHeight: 0.94, letterSpacing: "-0.012em",
            color: "var(--tsh-cream)", margin: "20px 0 0",
            maxWidth: 920, textWrap: "balance",
          }}>
            A neighbourhood<br />
            brunch on <span style={{ fontStyle: "italic", color: "var(--tsh-coral-soft)" }}>17th&nbsp;Ave</span>.
          </h1>
          <p style={{
            fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.55,
            color: "rgba(244,236,216,.85)", maxWidth: 520, margin: "28px 0 36px",
          }}>
            Chef Andrea Harling's heritage recipes, made nearly everything in‑house from local producers. Brunch, dinner brunch, and a monthly high tea.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button variant="coral" size="lg" onClick={onReserve}>Make a Reservation <ArrowRight size={16}/></Button>
            <Button variant="onDark" size="lg">View Menu</Button>
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14 }}>
          <Script color="var(--tsh-coral-soft)" size={44} rotate={-4} style={{ textShadow: "0 1px 8px rgba(0,0,0,.3)" }}>
            since 2019
          </Script>
          <img src="/logo-cream.png" alt="" style={{ width: 140, height: 140, opacity: 0.92 }}/>
        </div>
      </div>
    </section>
  );
}
