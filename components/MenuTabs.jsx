"use client";
import { useState } from "react";
import Eyebrow from "./Eyebrow";
import Tag from "./Tag";
import { MENUS } from "@/data/menus";

export default function MenuTabs() {
  const [tab, setTab] = useState("Brunch");
  const tabs = Object.keys(MENUS);
  const m = MENUS[tab];

  return (
    <section style={{ background: "var(--paper)", padding: "120px 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Eyebrow rule={false}>The Menu</Eyebrow>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5.4vw, 64px)", margin: "16px 0 12px", color: "var(--fg-1)" }}>A look at what we're serving</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--fg-3)", margin: 0 }}>
            Menus rotate seasonally. Full PDF menus available below.
          </p>
        </div>

        <div role="tablist" style={{
          display: "inline-flex", gap: 4, padding: 4, borderRadius: 999,
          background: "var(--paper-warm)", border: "1px solid var(--line)",
          marginBottom: 40,
        }}>
          {tabs.map(t => (
            <button key={t} role="tab" aria-selected={t === tab}
              onClick={() => setTab(t)}
              style={{
                fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13,
                letterSpacing: "0.02em",
                padding: "10px 22px", borderRadius: 999, border: 0, cursor: "pointer",
                background: t === tab ? "var(--tsh-navy)" : "transparent",
                color: t === tab ? "var(--tsh-cream)" : "var(--fg-1)",
                transition: "all 220ms var(--ease-soft)",
              }}>{t}</button>
          ))}
        </div>

        <div style={{ fontFamily: "var(--font-script)", fontSize: 28, color: "var(--tsh-coral)", marginBottom: 24, transform: "rotate(-2deg)", transformOrigin: "left", display: "inline-block" }}>
          {m.note}
        </div>

        <div key={tab} style={{ animation: "tsh-fadeUp 360ms var(--ease-out)", display: "grid", gap: 56 }}>
          {m.sections.map(sec => (
            <div key={sec.title}>
              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 32, color: "var(--fg-1)",
                margin: "0 0 8px", paddingBottom: 14, borderBottom: "1px solid var(--tsh-navy)",
                display: "flex", alignItems: "baseline", gap: 12,
              }}>
                <span>{sec.title}</span>
                <span style={{ flex: 1, borderBottom: "1px solid var(--line)", height: 1, alignSelf: "center", marginBottom: 6 }} />
              </h3>
              <div>
                {sec.items.map(it => (
                  <div key={it.name} style={{
                    display: "grid", gridTemplateColumns: "1fr auto", gap: 18,
                    padding: "18px 0", borderBottom: "1px dashed var(--line)",
                    alignItems: "baseline",
                  }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--fg-1)" }}>{it.name}</span>
                        {it.tags.map(t => <Tag key={t} tone={t === "Signature" ? "coral" : t === "Per Guest" ? "navy" : "sage"}>{t}</Tag>)}
                      </div>
                      {it.desc && <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--fg-3)", marginTop: 4, maxWidth: 540 }}>{it.desc}</div>}
                    </div>
                    {it.price > 0 && (
                      <div style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 17, color: "var(--ink-soft)" }}>{it.price}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
