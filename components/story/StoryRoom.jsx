import Eyebrow from "../Eyebrow";
import Script from "../Script";

export default function StoryRoom() {
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <Eyebrow>The Room</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.6vw, 56px)",
            lineHeight: 1.02, color: "var(--fg-1)", margin: "20px 0 16px",
            textWrap: "balance",
          }}>
            Deep navy walls, walnut wood, a soft glow you can feel from the sidewalk.
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--fg-2)", maxWidth: 580 }}>
            We built the room to feel like the inside of a favourite sweater — warm, lived‑in, the kind of place that asks you to stay a second hour. Pendants over every table. Records, not playlists. A bar that knows your name by the third visit.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gridTemplateRows: "260px 260px", gap: 14 }}>
          <img src="/photos/imgp1106.jpeg" alt="The dining room" style={{ ...img, gridRow: "1 / span 2" }} />
          <img src="/photos/dinner-cocktail.jpeg" alt="" style={img} />
          <img src="/photos/img-5663.jpeg" alt="" style={img} />
          <img src="/photos/img-7312.jpeg" alt="" style={img} />
          <div style={{
            background: "var(--tsh-navy)", color: "var(--tsh-cream)",
            display: "flex", flexDirection: "column", justifyContent: "center",
            padding: "26px 28px", borderRadius: 8,
          }}>
            <Script color="var(--tsh-coral-soft)" size={28}>find us</Script>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, lineHeight: 1.05, marginTop: 8 }}>
              819 17th Ave SW
            </div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(244,236,216,.7)", marginTop: 4 }}>
              Calgary, Alberta
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const img = { width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 };
