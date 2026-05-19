import Eyebrow from "./Eyebrow";
import Button from "./Button";
import Script from "./Script";

export default function StoryBlock() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 80, alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <img src="/photos/img-7306.jpeg" alt="Chef Andrea Harling at a guest's table" style={{
            width: "100%", aspectRatio: "5 / 4", objectFit: "cover",
            borderRadius: 8, boxShadow: "0 16px 48px rgba(139,90,53,.18)",
          }}/>
          <div style={{
            position: "absolute", bottom: -28, left: 28,
            background: "var(--paper)", padding: "14px 18px", borderRadius: 6,
            boxShadow: "0 8px 24px rgba(27,38,56,.12)", maxWidth: 220,
          }}>
            <Script size={28} color="var(--tsh-navy)">— Andrea</Script>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 11, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.14em", marginTop: 2 }}>
              Founder &amp; Chef
            </div>
          </div>
        </div>
        <div>
          <Eyebrow>Our Story</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 64px)",
            lineHeight: 1.02, letterSpacing: "-0.005em",
            color: "var(--fg-1)", margin: "20px 0 24px", textWrap: "balance",
          }}>
            A living story of family, food, and the people who pour themselves into a room.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--fg-2)", maxWidth: 540, textWrap: "pretty" }}>
            The Sweatered Hen began with a simple desire: a gathering place where childhood-favourite recipes could be shared and become new memories. Andrea Harling built the menu from her family's table — Ganny's biscuits, Harling maple sausage, the kind of cooking that asks you to slow down.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--fg-2)", maxWidth: 540 }}>
            Today, on 17th Avenue, that table seats a neighbourhood.
          </p>
          <div style={{ marginTop: 28 }}>
            <Button variant="secondary">Meet the team</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
