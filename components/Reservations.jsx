"use client";
import { useState, useEffect } from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";
import Script from "./Script";
import { IconClose, ArrowRight } from "./Icons";

// ---------------------------------------------------------------
// Toast Tab integration
// ---------------------------------------------------------------
// The Sweatered Hen takes reservations via Toast Tab ("Toast Tables").
// When the user confirms in our modal, we redirect to Toast with the
// date, time, and party size pre-filled in the query string.
//
// To wire this up to the REAL Toast booking widget, replace TOAST_BASE
// below with the URL from your Toast Tables dashboard. It should look
// something like:
//   https://tables.toasttab.com/restaurants/tsh-<id>/findTime
// Keep the trailing path "findTime" — that's the screen we want.
const TOAST_BASE = "https://tables.toasttab.com/restaurants/tsh-restaurant-id/findTime";
// ---------------------------------------------------------------

function toastUrl({ date, time, party }) {
  const params = new URLSearchParams();
  if (party) params.set("size", String(party));
  if (date) params.set("date", date);
  if (time) {
    // Convert "5:30pm" → "17:30" for Toast's expected format
    const m = time.match(/(\d+):(\d+)\s*(am|pm)/i);
    if (m) {
      let h = parseInt(m[1], 10) % 12;
      if (m[3].toLowerCase() === "pm") h += 12;
      params.set("time", `${String(h).padStart(2, "0")}:${m[2]}`);
    }
  }
  return `${TOAST_BASE}?${params.toString()}`;
}

const inputStyle = {
  fontFamily: "var(--font-body)", fontSize: 14,
  padding: "12px 14px", borderRadius: 4,
  border: "1px solid var(--line)", background: "#FFFEF8",
  color: "var(--fg-1)", outline: "none", width: "100%",
};

function Field({ label, children }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{
        fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 11,
        textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--fg-3)",
      }}>{label}</span>
      {children}
    </label>
  );
}

function formatDate(d) {
  if (!d) return "—";
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
}

export default function Reservations({ open, onClose }) {
  const [step, setStep] = useState("form");
  const [party, setParty] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (!open) return;
    setStep("form");
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  const times = ["10:00am","10:30am","11:00am","11:30am","12:00pm","12:30pm","1:00pm","5:30pm","6:00pm","6:30pm","7:00pm","7:30pm","8:00pm"];

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 50,
      background: "rgba(18,26,40,.55)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24, animation: "tsh-fadeUp 220ms var(--ease-out)",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "min(620px, 100%)", background: "var(--paper)",
        borderRadius: 8, overflow: "hidden",
        boxShadow: "0 32px 80px rgba(0,0,0,.4)",
        animation: "tsh-fadeUp 320ms var(--ease-out)",
      }}>
        <div style={{ background: "var(--tsh-navy)", color: "var(--tsh-cream)", padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <Eyebrow color="var(--tsh-coral-soft)" rule={false}>Reservation</Eyebrow>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 26, lineHeight: 1.05, marginTop: 6 }}>
              {step === "form" ? "Book a table" : "You're on the list."}
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" style={{
            background: "transparent", border: 0, color: "var(--tsh-cream)", cursor: "pointer", padding: 6, marginTop: -4,
          }}><IconClose/></button>
        </div>

        {step === "form" && (
          <div style={{ padding: "28px 28px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              <Field label="Your name"><input value={name} onChange={e => setName(e.target.value)} placeholder="Andrea Harling" style={inputStyle}/></Field>
              <Field label="Party size">
                <div style={{ display: "flex", gap: 6 }}>
                  {[1,2,3,4,5,6,7,8].map(n => (
                    <button key={n} onClick={() => setParty(n)} style={{
                      flex: 1, padding: "10px 0", borderRadius: 4,
                      border: "1px solid " + (party === n ? "var(--tsh-navy)" : "var(--line)"),
                      background: party === n ? "var(--tsh-navy)" : "#FFFEF8",
                      color: party === n ? "var(--tsh-cream)" : "var(--fg-1)",
                      fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13,
                      cursor: "pointer", transition: "all 180ms",
                    }}>{n}</button>
                  ))}
                </div>
              </Field>
            </div>

            <div style={{ marginTop: 18 }}>
              <Field label="Date">
                <input type="date" value={date} onChange={e => setDate(e.target.value)} style={inputStyle}/>
              </Field>
            </div>

            <div style={{ marginTop: 18 }}>
              <Field label="Time">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(86px, 1fr))", gap: 8 }}>
                  {times.map(t => (
                    <button key={t} onClick={() => setTime(t)} style={{
                      padding: "10px 0", borderRadius: 999,
                      border: "1px solid " + (time === t ? "var(--tsh-coral)" : "var(--line)"),
                      background: time === t ? "var(--tsh-coral)" : "#FFFEF8",
                      color: time === t ? "var(--tsh-cream)" : "var(--fg-1)",
                      fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 13,
                      cursor: "pointer",
                    }}>{t}</button>
                  ))}
                </div>
              </Field>
            </div>

            <div style={{ marginTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <Script size={26} color="var(--ink-soft)" style={{ opacity: 0.7 }}>see you soon —</Script>
              <Button variant="primary" onClick={() => {
                if (!(date && time && name)) return;
                // Open Toast Tab with the prefilled fields. On the real
                // site the user finishes the booking on Toast's side and
                // gets the email confirmation from Toast — our modal
                // exists to make the entry feel native to the brand.
                window.open(toastUrl({ date, time, party }), "_blank", "noopener");
                setStep("done");
              }} style={{ opacity: (date && time && name) ? 1 : 0.5, pointerEvents: (date && time && name) ? "auto" : "none" }}>
                Confirm on Toast <ArrowRight/>
              </Button>
            </div>
          </div>
        )}

        {step === "done" && (
          <div style={{ padding: "40px 28px 36px", textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: "var(--tsh-coral)", color: "var(--tsh-cream)", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, margin: "0 0 8px", color: "var(--fg-1)" }}>Thanks, {(name || "friend").split(" ")[0]}.</h3>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--fg-2)", maxWidth: 380, margin: "0 auto" }}>
              We've opened Toast in a new tab so you can finish your reservation — for <b>{party}</b>, <b>{formatDate(date)}</b>, <b>{time}</b>. Your confirmation email will come from Toast.
            </p>
            <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 12 }}>
              <Button variant="secondary" onClick={onClose}>Close</Button>
              <Button variant="primary" onClick={() => window.open(toastUrl({ date, time, party }), "_blank", "noopener")}>Open Toast again</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
