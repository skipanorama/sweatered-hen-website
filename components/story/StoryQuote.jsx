export default function StoryQuote() {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "140px 0", position: "relative" }}>
      <div className="container" data-stack-mobile style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 56, alignItems: "center" }}>
        <img src="/photos/founder-detail.jpeg" alt="" style={{
          width: 320, aspectRatio: "3 / 4", objectFit: "cover",
          borderRadius: 8, boxShadow: "0 16px 48px rgba(139,90,53,.18)",
        }}/>
        <div style={{ maxWidth: 640 }}>
          <div aria-hidden style={{
            fontFamily: "var(--font-display)", fontStyle: "italic",
            fontSize: 140, lineHeight: 0.6, color: "var(--tsh-coral)",
            opacity: 0.4, marginBottom: -20,
          }}>“</div>
          <p style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.4vw, 44px)",
            lineHeight: 1.15, letterSpacing: "-0.003em",
            color: "var(--fg-1)", margin: 0, textWrap: "balance",
          }}>
            The Hen is the heart of my life, set on a table for anyone who walks in. I cook for you the way I cook for my own family. That has never changed.
          </p>
          <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 32, height: 1, background: "var(--tsh-navy)" }} />
            <div style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, color: "var(--fg-1)", letterSpacing: "0.04em" }}>
              Andrea Harling, Founder &amp; Chef
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
