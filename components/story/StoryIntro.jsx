import Eyebrow from "../Eyebrow";

export default function StoryIntro() {
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0" }}>
      <div className="container" style={{
        display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 80, alignItems: "start",
      }}>
        <div style={{ position: "sticky", top: 120 }}>
          <Eyebrow>The Beginning</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.6vw, 56px)",
            lineHeight: 1.02, letterSpacing: "-0.005em",
            color: "var(--fg-1)", margin: "20px 0 0", textWrap: "balance", maxWidth: 420,
          }}>
            It started with a single, simple desire.
          </h2>
        </div>

        <div style={{ display: "grid", gap: 22 }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.6, color: "var(--fg-2)", margin: 0, textWrap: "pretty" }}>
            Andrea Harling wanted a gathering place. Somewhere her family's childhood-favourite recipes could be shared with the people of Calgary — and become someone else's memories.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--fg-2)", margin: 0 }}>
            On 17th Avenue, in a room she paints deep navy and floods with the soft glow of brass pendants, that idea became The Sweatered Hen. A neighbourhood brunch where Ganny's biscuits sit alongside Harling maple sausage, where the cooking asks you to slow down and stay a while.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--fg-2)", margin: 0 }}>
            What began as one woman's table now seats a neighbourhood. The recipes haven't changed. The hands making them have only grown.
          </p>

          <div style={{
            marginTop: 28,
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24,
            paddingTop: 28, borderTop: "1px solid var(--line)",
          }}>
            <Stat label="Year opened" value="2019" />
            <Stat label="On 17th Ave" value="819" />
            <Stat label="Ganny's biscuits sold" value="40k+" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 44, color: "var(--tsh-coral)", lineHeight: 1 }}>{value}</div>
      <div style={{ fontFamily: "var(--font-body)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--fg-3)", marginTop: 8 }}>{label}</div>
    </div>
  );
}
