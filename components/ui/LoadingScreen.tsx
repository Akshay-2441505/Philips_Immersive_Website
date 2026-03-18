"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    // Simulate asset loading progress
    let current = 0;
    const interval = setInterval(() => {
      // Fast at start, slow in middle, fast at end
      const remaining = 100 - current;
      const step = current < 60 ? 3 : current < 85 ? 1.2 : 2;
      current = Math.min(current + step, 100);
      setProgress(Math.floor(current));

      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: current / 100, duration: 0.2, ease: "power1.out" });
      }
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${Math.floor(current)}%`;
      }

      if (current >= 100) {
        clearInterval(interval);
        // Exit animation
        const tl = gsap.timeline({ onComplete });
        tl.to(logoRef.current, { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" })
          .to(overlay, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.1");
      }
    }, 40);

    // Subtle logo pulse while loading
    gsap.to(logoRef.current, {
      opacity: 0.6,
      yoyo: true,
      repeat: -1,
      duration: 1.2,
      ease: "sine.inOut",
    });

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Philips experience"
      style={{
        position: "fixed",
        inset: 0,
        background: "#060a0f",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
      }}
    >
      {/* Philips logo / wordmark */}
      <div ref={logoRef} style={{ textAlign: "center" }}>
        <p style={{
          fontSize: "clamp(32px, 6vw, 60px)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "#fff",
        }}>
          Philips
        </p>
        <p style={{
          fontSize: 11,
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          color: "var(--philips-blue)",
          fontWeight: 600,
          marginTop: 8,
        }}>
          Technology That Improves Lives
        </p>
      </div>

      {/* Progress track */}
      <div style={{ width: "min(320px, 60vw)" }}>
        <div style={{
          width: "100%",
          height: 1,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 2,
          overflow: "hidden",
          marginBottom: 12,
        }}>
          <div
            ref={progressBarRef}
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(90deg, var(--philips-blue) 0%, #60b0ff 100%)",
              transformOrigin: "left center",
              transform: "scaleX(0)",
              boxShadow: "0 0 10px var(--philips-blue-glow)",
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 10, letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>
            Loading experience
          </span>
          <span
            ref={progressTextRef}
            style={{ fontSize: 11, fontWeight: 600, color: "var(--philips-blue)", fontVariantNumeric: "tabular-nums" }}
          >
            0%
          </span>
        </div>
      </div>
    </div>
  );
}
