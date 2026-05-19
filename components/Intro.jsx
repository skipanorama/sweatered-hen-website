import Eyebrow from "./Eyebrow";
import Button from "./Button";
import Script from "./Script";

export default function Intro() {
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0 110px" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 80, alignItems: "center" }}>
        <div>
          <Eyebrow>On 17th Avenue</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5.4vw, 76px)",
            lineHeight: 0.98, letterSpacing: "-0.008em",
            color: "var(--fg-1)", margin: "20px 0 28px", textWrap: "balance",
          }}>
            Comfort, warmth and <span style={{ fontStyle: "italic", color: "var(--tsh-coral)" }}>deliciousness</span>.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.55, color: "var(--fg-2)", maxWidth: 540, marginTop: 0, textWrap: "pretty" }}>
            The Hen has grown into a true neighbourhood staple — a place for community, comfort and connection. Walk through the doors and you're stepping into the heart of Andrea's life: family recipes, generous plates, and a room that asks you to stay a while.
          </p>
          <div style={{ marginTop: 36, display: "flex", gap: 14, alignItems: "center" }}>
            <Button variant="secondary">Our Story</Button>
            <Script color="var(--ink-soft)" size={28} style={{ opacity: 0.85 }}>— Andrea Harling</Script>
          </div>
        </div>
        <div style={{ position: "relative", aspectRatio: "4 / 5" }}>
          <img src="/photos/img-5693.jpeg" alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", borderRadius: 6, boxShadow: "0 16px 48px rgba(139,90,53,.20)",
          }}/>
          <img src="/photos/img-6432.jpeg" alt="" style={{
            position: "absolute", bottom: -36, left: -40, width: "55%", aspectRatio: "1 / 1",
            objectFit: "cover", borderRadius: 6, boxShadow: "0 12px 32px rgba(27,38,56,.18)",
            border: "6px solid var(--paper)",
          }}/>
        </div>
      </div>
    </section>
  );
}
