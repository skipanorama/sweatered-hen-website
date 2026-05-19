import Script from "../Script";

export default function VisitMap() {
  return (
    <section style={{ background: "var(--paper)", padding: "0 0 60px" }}>
      <div className="container">
        <div style={{
          position: "relative",
          aspectRatio: "16 / 7",
          borderRadius: 8, overflow: "hidden",
          boxShadow: "0 16px 48px rgba(27,38,56,.12)",
        }}>
          {/* Map placeholder — swap with real <iframe src="https://www.google.com/maps/embed?..."> */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, #E8DDC2 0%, #F4ECD8 100%)",
            backgroundImage: `
              linear-gradient(90deg, rgba(139,90,53,.08) 1px, transparent 1px),
              linear-gradient(0deg, rgba(139,90,53,.08) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }} aria-hidden />
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 12, textAlign: "center",
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 999,
              background: "var(--tsh-coral)", color: "var(--tsh-cream)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 24px rgba(217,78,69,.4)",
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>
            </div>
            <Script color="var(--fg-1)" size={28}>you are here</Script>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--fg-3)" }}>Replace this placeholder with an embedded Google Map.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
