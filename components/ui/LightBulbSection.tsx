"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { MagneticButton } from "@/components";

const TOTAL_FRAMES = 240;
const SCROLL_MULTIPLIER = 4; // outer = 5× viewport, giving 4× scroll range

function frameSrc(n: number): string {
  return `/bulb-frames/ezgif-frame-${String(n).padStart(3, "0")}.jpg`;
}

export function LightBulbSection() {
  const outerRef  = useRef<HTMLDivElement>(null);   // tall scrollable container
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef  = useRef(0);
  const rafRef    = useRef(0);
  const textRef   = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const hintRef   = useRef<HTMLParagraphElement>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [allLoaded, setAllLoaded]     = useState(false);

  // ── Draw a frame on canvas ───────────────────────────────────────────────
  const draw = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img    = imagesRef.current[index];
    if (!canvas || !img?.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width, ch = canvas.height;
    const iw = img.naturalWidth, ih = img.naturalHeight;

    // Cover-fit: fill the canvas, centre-crop
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale, dh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }, []);

  // ── Resize canvas to physical pixels ────────────────────────────────────
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width  = canvas.offsetWidth  * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    draw(frameRef.current);
  }, [draw]);

  // ── Preload all 240 frames in parallel ───────────────────────────────────
  useEffect(() => {
    let done = 0;
    const list: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        done++;
        setLoadedCount(done);
        if (i === 0) draw(0);               // show frame 1 immediately
        if (done === TOTAL_FRAMES) setAllLoaded(true);
      };
      img.src = frameSrc(i + 1);
      list.push(img);
    }
    imagesRef.current = list;

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [draw, resizeCanvas]);

  // ── Scroll handler — reads Lenis-driven native scroll via getBoundingClientRect ──
  useEffect(() => {
    if (!allLoaded) return;
    draw(0);

    const onScroll = () => {
      const outer = outerRef.current;
      if (!outer) return;

      const rect     = outer.getBoundingClientRect();
      // Distance scrolled INTO this section (negative rect.top when outer top is above viewport)
      const scrolled = Math.max(0, -rect.top);
      const total    = outer.offsetHeight - window.innerHeight;
      if (total <= 0) return;

      const progress = Math.min(1, scrolled / total);

      // Map progress → frame index
      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(progress * TOTAL_FRAMES))
      );

      if (index !== frameRef.current) {
        frameRef.current = index;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => draw(index));
      }

      // Text reveal at 82%
      if (textRef.current) {
        const tp = Math.max(0, Math.min(1, (progress - 0.82) / 0.14));
        textRef.current.style.opacity   = tp.toFixed(3);
        textRef.current.style.transform =
          `translateX(-50%) translateY(${((1 - tp) * 22).toFixed(1)}px)`;
      }

      // Hero text fades out smoothly between 0% and 25% scroll progress
      if (heroTextRef.current) {
        const hp = Math.max(0, 1 - progress * 4); 
        heroTextRef.current.style.opacity = hp.toFixed(3);
        heroTextRef.current.style.transform = `translateY(${((1 - hp) * -40).toFixed(1)}px)`;
        heroTextRef.current.style.pointerEvents = hp > 0.1 ? "auto" : "none";
      }

      // Hint fades out at start
      if (hintRef.current) {
        hintRef.current.style.opacity =
          Math.max(0, 1 - progress * 18).toFixed(3);
      }
    };

    // Lenis fires native scroll events via its internal scrollTo/rAF loop
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // calculate immediately in case already scrolled into view

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [allLoaded, draw]);

  const loadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    // ── Outer tall div gives the scroll distance ──────────────────────────
    <div
      ref={outerRef}
      id="lighting"
      aria-label="Philips Lighting Heritage"
      style={{
        position: "relative",
        height:   `${(SCROLL_MULTIPLIER + 1) * 100}vh`, // 500vh
      }}
    >
      {/* ── Sticky viewport container — stays at top while user scrolls ── */}
      <div
        style={{
          position: "sticky",
          top:      0,
          height:   "100vh",
          width:    "100%",
          overflow: "hidden",
          background: "#000",
        }}
      >
        {/* Canvas — fills sticky viewport */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />

        {/* ── Hero Text Overlay ─────────────────────────────────────── */}
        <div 
          ref={heroTextRef}
          style={{
            position: "absolute",
            top: "22%",
            left: "0",
            right: "0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            zIndex: 10,
            willChange: "transform, opacity",
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 55%)",
            paddingTop: "20px",
            paddingBottom: "40px",
          }}
        >
          <p style={{ opacity: 0.9, fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", color: "var(--philips-blue)", marginBottom: 28, fontWeight: 600 }}>
            Philips Innovation
          </p>
          <h1 className="text-hero" style={{ marginBottom: 24, fontSize: "clamp(48px, 8vw, 110px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", color: "#fff", textShadow: "0 4px 60px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)" }}>
            Technology that<br />
            <span style={{ color: "var(--philips-blue)", textShadow: "0 0 40px rgba(10,110,209,0.5)" }}>improves lives.</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: 520, margin: "0 auto 48px", fontSize: 18, lineHeight: 1.6 }}>
            An immersive journey into the future of healthcare,<br />
            AI diagnostics, and connected living.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <MagneticButton variant="primary" href="#innovation">Explore Innovation →</MagneticButton>
            <MagneticButton variant="outline" href="#products">View Products</MagneticButton>
          </div>
        </div>

        {/* Bottom vignette — keeps text legible */}
        <div style={{
          position: "absolute", left: 0, right: 0, bottom: 0,
          height: "38%",
          background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }} />

        {/* ── Loading overlay ─────────────────────────────────────────── */}
        {!allLoaded && (
          <div
            aria-live="polite"
            style={{
              position: "absolute", inset: 0, background: "#000",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              zIndex: 20,
            }}
          >
            <p style={{
              fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)", marginBottom: 28,
            }}>
              Preparing illumination
            </p>
            <div style={{
              width: "min(260px,55vw)", height: 1,
              background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden",
            }}>
              <div style={{
                width: `${loadPercent}%`, height: "100%",
                background: "linear-gradient(90deg,#0a6ed1,#60c0ff)",
                transition: "width 0.08s linear",
              }} />
            </div>
            <p style={{
              fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 14,
              fontVariantNumeric: "tabular-nums", letterSpacing: "0.06em",
            }}>
              {loadPercent}%
            </p>
          </div>
        )}

        {/* ── Text reveal at end of sequence ─────────────────────────── */}
        <div
          ref={textRef}
          style={{
            position: "absolute", bottom: "12%", left: "50%",
            transform: "translateX(-50%) translateY(22px)",
            textAlign: "center", opacity: 0, zIndex: 5,
            pointerEvents: "none", willChange: "transform, opacity",
            width: "min(560px, 88vw)",
          }}
        >
          <p style={{
            fontSize: 10, letterSpacing: "0.38em", textTransform: "uppercase",
            color: "rgba(255,195,80,0.85)", fontWeight: 600, marginBottom: 14,
          }}>
            Philips Lighting
          </p>
          <h2 style={{
            fontSize: "clamp(22px, 3.5vw, 46px)",
            fontWeight: 700, color: "#fff",
            lineHeight: 1.18, letterSpacing: "-0.02em", marginBottom: 14,
            textShadow: "0 2px 40px rgba(0,0,0,0.85)",
          }}>
            135 years of illuminating<br />
            <span style={{ color: "#ffc04d" }}>the world.</span>
          </h2>
          <p style={{
            fontSize: 14, color: "rgba(255,255,255,0.5)",
            maxWidth: 380, margin: "0 auto", lineHeight: 1.8,
            textShadow: "0 1px 20px rgba(0,0,0,0.8)",
          }}>
            From the first incandescent lamp to intelligent<br />
            connected lighting — Philips brings light to life.
          </p>
        </div>

        {/* ── Scroll hint ─────────────────────────────────────────────── */}
        {allLoaded && (
          <p
            ref={hintRef}
            style={{
              position: "absolute", bottom: 26, left: "50%",
              transform: "translateX(-50%)",
              fontSize: 9, letterSpacing: "0.25em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)", zIndex: 6, whiteSpace: "nowrap",
            }}
          >
            Scroll to illuminate
          </p>
        )}
      </div>
    </div>
  );
}
