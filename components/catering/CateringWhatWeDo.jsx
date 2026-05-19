import Eyebrow from "../Eyebrow";

const OFFERINGS = [
  {
    eyebrow: "From $18 / guest",
    title: "Brunch Trays",
    body: "Ganny's biscuits, Lemon ricotta pancakes, a frittata, breakfast potatoes, fruit. Set up at room temperature, instructions included.",
    minGuests: "8 guest minimum",
    photo: "/photos/post-week3.png",
  },
  {
    eyebrow: "From $42 / guest",
    title: "High-Tea Boxes",
    body: "Sandwiches, scones with house preserves and clotted cream, sweets, loose-leaf tea. Beautifully packaged for showers, birthdays, retirements.",
    minGuests: "6 guest minimum",
    photo: "/photos/img-5663.jpeg",
  },
  {
    eyebrow: "Quote on request",
    title: "Full-Service Events",
    body: "Weddings, anniversaries, corporate dinners. Our team brings the food, the bar, and the warmth of the room — and leaves your space cleaner than we found it.",
    minGuests: "20+ guests",
    photo: "/photos/dinner-cocktail.jpeg",
  },
];

export default function CateringWhatWeDo() {
  return (
    <section style={{ background: "var(--paper)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <Eyebrow rule={false}>What We Cater</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(38px, 4.8vw, 60px)", lineHeight: 1.02, color: "var(--fg-1)", margin: "16px auto 0", maxWidth: 680, textWrap: "balance" }}>
            Three ways to taste the Hen, off-site.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {OFFERINGS.map(o => (
            <div key={o.title} style={{ display: "flex", flexDirection: "column" }}>
              <img src={o.photo} alt="" style={{
                width: "100%", aspectRatio: "5 / 6", objectFit: "cover",
                borderRadius: 8, boxShadow: "0 12px 32px rgba(27,38,56,.10)",
              }}/>
              <div style={{ marginTop: 24, fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--tsh-coral)" }}>{o.eyebrow}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, lineHeight: 1.1, color: "var(--fg-1)", margin: "10px 0 12px" }}>{o.title}</h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.6, color: "var(--fg-2)", margin: 0 }}>{o.body}</p>
              <div style={{ marginTop: "auto", paddingTop: 16, fontFamily: "var(--font-body)", fontSize: 12, color: "var(--fg-3)" }}>{o.minGuests}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
