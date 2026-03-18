"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useExperienceStore } from "@/lib/store";

const NAV_LINKS = [
  { label: "Innovation", href: "#innovation" },
  { label: "Healthcare", href: "#healthcare" },
  { label: "Products", href: "#products" },
  { label: "Timeline", href: "#timeline" },
];

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollProgress, audioEnabled, toggleAudio } = useExperienceStore();

  // Fade in on mount
  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  // Glass blur effect kicks in after scrolling 5%
  useEffect(() => {
    setScrolled(scrollProgress > 0.05);
  }, [scrollProgress]);

  const handleAnchorClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: "var(--z-nav)",
        padding: "0 48px",
        height: 72,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.4s ease, backdrop-filter 0.4s ease",
        background: scrolled ? "rgba(6, 10, 15, 0.7)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "var(--white)",
          textDecoration: "none",
          letterSpacing: "-0.01em",
        }}
      >
        <span style={{ color: "var(--philips-blue)" }}>Philips</span>
      </Link>

      {/* Links */}
      <ul
        style={{
          display: "flex",
          gap: 40,
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <button
              onClick={() => handleAnchorClick(link.href)}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.7)",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: "0.04em",
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "color 0.2s ease",
                padding: "4px 0",
                fontFamily: "inherit",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--white)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.7)")
              }
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Right side actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* Audio toggle */}
        <button
          onClick={toggleAudio}
          aria-label={audioEnabled ? "Mute audio" : "Enable audio"}
          title={audioEnabled ? "Mute audio" : "Enable audio"}
          style={{
            background: "none",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "50%",
            width: 36,
            height: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "rgba(255,255,255,0.6)",
            fontSize: 14,
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--philips-blue)";
            (e.currentTarget as HTMLElement).style.color = "var(--white)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)";
            (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)";
          }}
        >
          {audioEnabled ? "🔊" : "🔇"}
        </button>
      </div>
    </nav>
  );
}
