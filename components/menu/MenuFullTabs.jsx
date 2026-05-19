"use client";
import { useState } from "react";
import Tag from "../Tag";
import { MENUS_FULL } from "@/data/menus-full";

export default function MenuFullTabs() {
  const tabs = Object.keys(MENUS_FULL);
  const [tab, setTab] = useState(tabs[0]);
  const m = MENUS_FULL[tab];

  return (
    <section style={{ background: "var(--paper)", padding: "60px 0 120px" }}>
      <div className="container">
        <div role="tablist" style={{
          position: "sticky", top: 78, zIndex: 10,
          display: "flex", justifyContent: "center", marginBottom: 48,
        }}>
          <div style={{
            display: "inline-flex", gap: 4, padding: 4, borderRadius: 999,
            background: "var(--paper-warm)", border: "1px solid var(--line)",
            boxShadow: "0 4px 12px rgba(27,38,56,.06)",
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
        </div>

        <div key={tab} style={{ animation: "tsh-fadeUp 360ms var(--ease-out)", maxWidth: 880, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontFamily: "var(--font-script)", fontSize: 36, color: "var(--tsh-coral)", display: "inline-block", transform: "rotate(-2deg)" }}>
              {m.note}
            </div>
            {m.intro && <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--fg-2)", maxWidth: 580, margin: "16px auto 0", lineHeight: 1.55 }}>{m.intro}</p>}
          </div>

          <div style={{ display: "grid", gap: 64 }}>
            {m.sections.map(sec => (
              <div key={sec.title}>
                <h2 style={{
                  fontFamily: "var(--font-display)", fontSize: 36, color: "var(--fg-1)",
                  margin: "0 0 10px", paddingBottom: 16, borderBottom: "1px solid var(--tsh-navy)",
                  display: "flex", alignItems: "baseline", gap: 14,
                }}>
                  <span>{sec.title}</span>
                  <span style={{ flex: 1, borderBottom: "1px solid var(--line)", height: 1, alignSelf: "center", marginBottom: 7 }} />
                  {sec.subtitle && <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 500 }}>{sec.subtitle}</span>}
                </h2>
                <div>
                  {sec.items.map(it => (
                    <div key={it.name} style={{
                      display: "grid", gridTemplateColumns: "1fr auto", gap: 24,
                      padding: "20px 0", borderBottom: "1px dashed var(--line)",
                      alignItems: "baseline",
                    }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <span style={{ fontFamily: "var(--font-display)", fontSize: 23, color: "var(--fg-1)", lineHeight: 1.1 }}>{it.name}</span>
                          {(it.tags || []).map(t => <Tag key={t} tone={t === "Signature" ? "coral" : t === "Per Guest" ? "navy" : "sage"}>{t}</Tag>)}
                        </div>
                        {it.desc && <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--fg-3)", marginTop: 6, maxWidth: 580, lineHeight: 1.55 }}>{it.desc}</div>}
                      </div>
                      {it.price > 0 && (
                        <div style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 18, color: "var(--ink-soft)" }}>{it.price}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
