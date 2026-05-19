import Eyebrow from "./Eyebrow";
import Tag from "./Tag";
import Button from "./Button";

const SPECIALTIES = [
  {
    eyebrow: "Signature",
    name: "Ganny's Cheese Biscuits",
    desc: "Sharp aged cheddar in a buttermilk biscuit, served warm with chive butter. Andrea's grandmother's recipe, on the menu since day one.",
    photo: "/photos/post-week3-thumb.png",
    price: "11",
    tags: ["V"],
  },
  {
    eyebrow: "House Made",
    name: "Harling Maple Sausage",
    desc: "Ground in-house, glazed with Saskatchewan maple. Plated with soft-scrambled eggs and a sourdough toast.",
    photo: "/photos/week4.jpeg",
    price: "19",
    tags: ["GF Option"],
  },
  {
    eyebrow: "Brunch Classic",
    name: "Lemon Ricotta Pancakes",
    desc: "Whipped ricotta folded through the batter. Saskatoon syrup, lemon curd, a soft blueberry compote.",
    photo: "/photos/image2.jpeg",
    price: "17",
    tags: ["V"],
  },
];

export default function Specialties() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <Eyebrow rule={false}>Our Specialties</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(38px, 5vw, 64px)",
            lineHeight: 1, letterSpacing: "-0.005em", color: "var(--fg-1)",
            margin: "16px auto 0", maxWidth: 720, textWrap: "balance",
          }}>
            A menu thoughtfully curated by <span style={{ fontStyle: "italic" }}>Chef Andrea Harling</span> — heritage, passion, unparalleled flavour.
          </h2>
        </div>

        <div style={{ display: "grid", gap: 80 }}>
          {SPECIALTIES.map((s, i) => (
            <div key={s.name} style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center",
              direction: i % 2 === 1 ? "rtl" : "ltr",
            }}>
              <div style={{ direction: "ltr" }}>
                <img src={s.photo} alt="" style={{
                  width: "100%", aspectRatio: "5 / 4", objectFit: "cover",
                  borderRadius: 8, boxShadow: "0 12px 32px rgba(27,38,56,.10)",
                }}/>
              </div>
              <div style={{ direction: "ltr" }}>
                <Eyebrow color="var(--tsh-walnut)">{s.eyebrow}</Eyebrow>
                <h3 style={{
                  fontFamily: "var(--font-display)", fontSize: 44, lineHeight: 1.05,
                  margin: "16px 0 14px", color: "var(--fg-1)", textWrap: "balance",
                }}>{s.name}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.6, color: "var(--fg-2)", maxWidth: 460, margin: "0 0 22px" }}>{s.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--tsh-coral)" }}>${s.price}</span>
                  <div style={{ width: 1, height: 22, background: "var(--line)" }} />
                  {s.tags.map(t => <Tag key={t} tone="sage">{t}</Tag>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 80 }}>
          <Button variant="primary">View the Full Brunch Menu</Button>
        </div>
      </div>
    </section>
  );
}
