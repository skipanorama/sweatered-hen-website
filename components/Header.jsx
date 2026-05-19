"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Button from "./Button";
import { ArrowRight } from "./Icons";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Story", href: "/story" },
  { label: "Menu", href: "/menu" },
  { label: "High Tea", href: "/high-tea" },
  { label: "Catering", href: "/catering" },
  { label: "Visit", href: "/visit" },
];

function Hamburger({ open, onToggle }) {
  return (
    <button
      data-mobile-only
      onClick={onToggle}
      aria-label={open ? "Close menu" : "Open menu"}
      style={{
        display: "none",
        width: 40, height: 40, padding: 8,
        background: "transparent", border: 0, cursor: "pointer",
        color: "var(--fg-1)",
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        {open ? (
          <><path d="M6 6l12 12" /><path d="M6 18 18 6" /></>
        ) : (
          <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>
        )}
      </svg>
    </button>
  );
}

export default function Header({ onReserve }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 30,
      background: scrolled || menuOpen ? "rgba(250, 245, 230, 0.96)" : "transparent",
      backdropFilter: scrolled || menuOpen ? "blur(12px) saturate(140%)" : "none",
      WebkitBackdropFilter: scrolled || menuOpen ? "blur(12px) saturate(140%)" : "none",
      borderBottom: scrolled || menuOpen ? "1px solid var(--line-soft)" : "1px solid transparent",
      transition: "background 220ms var(--ease-soft), border-color 220ms",
    }}>
      <div className="container" style={{
        display: "grid", gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center", padding: "18px 0", gap: 24,
      }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 12, color: "var(--fg-1)", justifySelf: "start" }}>
          <img src="/logo.png" alt="" style={{ width: 44, height: 44, display: "block" }} />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 19, lineHeight: 1, letterSpacing: "-0.005em" }}>
            The Sweatered Hen
          </span>
        </Link>

        <nav style={{ display: "flex", gap: 30, justifySelf: "center" }}>
          {LINKS.map(l => {
            const isActive = l.href === "/" ? pathname === "/" : pathname?.startsWith(l.href);
            return (
              <Link key={l.label} href={l.href} style={{
                fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 13,
                letterSpacing: "0.02em",
                color: isActive ? "var(--tsh-coral)" : "var(--fg-1)",
                paddingBottom: 4,
                borderBottom: isActive ? "1px solid currentColor" : "1px solid transparent",
                transition: "color 180ms",
              }}>{l.label}</Link>
            );
          })}
        </nav>

        <div style={{ justifySelf: "end", display: "flex", alignItems: "center", gap: 8 }}>
          <Button variant="primary" size="sm" onClick={onReserve}>
            <span data-desktop-only>Reservations </span>
            <span data-mobile-only style={{ display: "none" }}>Reserve</span>
            <ArrowRight size={13} />
          </Button>
          <Hamburger open={menuOpen} onToggle={() => setMenuOpen(o => !o)} />
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div data-mobile-menu style={{
          borderTop: "1px solid var(--line-soft)",
          background: "rgba(250, 245, 230, 0.98)",
          padding: "12px 0",
        }}>
          <div className="container" style={{ display: "grid", gap: 0 }}>
            {LINKS.map(l => {
              const isActive = l.href === "/" ? pathname === "/" : pathname?.startsWith(l.href);
              return (
                <Link key={l.label} href={l.href} style={{
                  fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 16,
                  color: isActive ? "var(--tsh-coral)" : "var(--fg-1)",
                  padding: "14px 0",
                  borderBottom: "1px solid var(--line-soft)",
                }}>{l.label}</Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
