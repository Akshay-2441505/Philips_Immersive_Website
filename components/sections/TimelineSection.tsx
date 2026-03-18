"use client";

import { useRef, useEffect, useState } from "react";
import { AnimatedText, GlassCard } from "@/components";

const MILESTONES = [
  { year: "1891", title: "Philips Founded",    body: "Gerard Philips establishes Philips & Co. in Eindhoven, Netherlands, manufacturing incandescent lamps." },
  { year: "1927", title: "First Radiogram",    body: "Philips launches the first radiogram — combining a radio receiver and gramophone in one device." },
  { year: "1963", title: "Compact Cassette",   body: "Philips invents the compact cassette tape, revolutionising portable audio for generations." },
  { year: "1982", title: "Compact Disc",       body: "Co-invented with Sony, the CD transforms music from analogue to digital forever." },
  { year: "1999", title: "Digital Healthcare", body: "Philips pivots to become a global leader in healthcare technology and diagnostic imaging." },
  { year: "2012", title: "Philips Hue",        body: "Launch of the world's first smart connected LED bulb system — intelligent lighting begins." },
  { year: "2025", title: "AI Healthcare",      body: "AI-driven diagnostics and precision medicine reach millions through Philips cloud health platforms." },
];

export function TimelineSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track) return;

      const rect     = outer.getBoundingClientRect();
      const scrolled = Math.max(0, -rect.top);
      const total    = outer.offsetHeight - window.innerHeight;
      if (total <= 0) return;

      const progress = Math.min(1, scrolled / total);
      const maxShift = track.scrollWidth - window.innerWidth + 96;
      track.style.transform = `translateX(${(-progress * maxShift).toFixed(1)}px)`;

      const idx = Math.round(progress * (MILESTONES.length - 1));
      setActiveIndex(Math.max(0, Math.min(MILESTONES.length - 1, idx)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="timeline" style={{ background: "var(--near-black)" }}>
      {/* Header */}
      <div style={{ padding: "96px 64px 40px" }}>
        <AnimatedText as="p" variant="fade-in" style={{ fontSize: 11, letterSpacing: "0.35em", color: "var(--philips-blue)", textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
          135 Years of Innovation
        </AnimatedText>
        <AnimatedText as="h2" variant="fade-up" className="text-section">Our story</AnimatedText>
      </div>

      {/* Outer — scroll space */}
      <div
        ref={outerRef}
        style={{ height: `${MILESTONES.length * 100}vh` }}
      >
        {/* Sticky viewport */}
        <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
          {/* Ambient Background Orbs */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
            <div style={{ position: "absolute", top: "10%", left: "20%", width: "40vw", height: "40vw", background: "radial-gradient(circle, rgba(10,110,209,0.12) 0%, transparent 60%)", filter: "blur(80px)" }} />
            <div style={{ position: "absolute", bottom: "-10%", right: "15%", width: "50vw", height: "50vw", background: "radial-gradient(circle, rgba(10,110,209,0.08) 0%, transparent 60%)", filter: "blur(100px)" }} />
          </div>

          {/* Spine */}
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.07)", zIndex: 1 }} />

          {/* Track */}
          <div
            ref={trackRef}
            style={{ display: "flex", alignItems: "center", paddingLeft: 64, height: "100%", willChange: "transform" }}
          >
            {MILESTONES.map((m, i) => {
              const isActive = i === activeIndex;
              const isPast   = i < activeIndex;
              return (
                <div key={m.year} style={{ flexShrink: 0, width: "min(310px, 68vw)", padding: "0 36px", position: "relative" }}>
                  {/* Connector */}
                  <div style={{
                    position: "absolute", top: "50%", left: 0, right: 0, height: 1,
                    background: isPast || isActive ? "var(--philips-blue)" : "rgba(255,255,255,0.07)",
                    transition: "background 0.4s", zIndex: 0,
                  }} />
                  {/* Dot */}
                  <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: "translate(-50%,-50%)",
                    width: isActive ? 18 : 10, height: isActive ? 18 : 10,
                    borderRadius: "50%",
                    background: isActive ? "var(--philips-blue)" : isPast ? "rgba(10,110,209,0.5)" : "rgba(255,255,255,0.18)",
                    boxShadow: isActive ? "0 0 18px var(--philips-blue-glow)" : "none",
                    zIndex: 2, transition: "all 0.4s",
                  }} />
                  {/* Card — alternates above/below */}
                  <div style={{ position: "absolute", [i % 2 === 0 ? "bottom" : "top"]: "calc(50% + 22px)", left: "50%", transform: "translateX(-50%)", width: 260 }}>
                    {/* Glowing Tether Line */}
                    <div style={{
                      position: "absolute",
                      [i % 2 === 0 ? "bottom" : "top"]: -22,
                      left: "50%",
                      width: 2,
                      height: 22,
                      transform: "translateX(-50%)",
                      background: isActive ? "var(--philips-blue)" : "rgba(255,255,255,0.08)",
                      boxShadow: isActive ? "0 0 10px var(--philips-blue-glow)" : "none",
                      transition: "all 0.5s ease",
                      zIndex: 1
                    }} />

                    <GlassCard hover={true} style={{
                      position: "relative",
                      zIndex: 2,
                      padding: "24px 22px",
                      opacity: isActive ? 1 : isPast ? 0.35 : 0.15,
                      transition: "opacity 0.5s ease, transform 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease, filter 0.5s ease",
                      transform: isActive ? "scale(1)" : "scale(0.9)",
                      border: isActive ? "1px solid rgba(10,110,209,0.5)" : "1px solid rgba(255,255,255,0.05)",
                      boxShadow: isActive ? "0 16px 40px rgba(10,110,209,0.15), inset 0 0 20px rgba(10,110,209,0.05)" : "none",
                      filter: isActive ? "brightness(1.1)" : "brightness(0.8)",
                      background: isActive ? "rgba(10,110,209,0.03)" : undefined
                    }}>
                      <p style={{ 
                        fontSize: 22, 
                        fontWeight: 800, 
                        color: "var(--philips-blue)", 
                        marginBottom: 8, 
                        letterSpacing: "-0.02em",
                        textShadow: isActive ? "0 0 16px rgba(10,110,209,0.4)" : "none",
                        transition: "text-shadow 0.5s ease"
                      }}>
                        {m.year}
                      </p>
                      <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, color: "rgba(255,255,255,0.95)" }}>{m.title}</p>
                      <p style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.65 }}>{m.body}</p>
                    </GlassCard>
                  </div>
                </div>
              );
            })}
            <div style={{ flexShrink: 0, width: 80 }} />
          </div>
        </div>
      </div>
      <div style={{ height: 72 }} />
    </div>
  );
}
