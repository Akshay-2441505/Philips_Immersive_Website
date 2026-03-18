"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionWrapper, MagneticButton, Container, Col, ParallaxLayer } from "@/components";
import { useExperienceStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useExperienceStore();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      // Entry animation
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo("#hero-label", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
        .fromTo(headlineRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, ease: "power4.out" }, "-=0.5")
        .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.5")
        .fromTo(scrollLineRef.current, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.8, ease: "power2.out" }, "-=0.3");

      // Scroll-driven headline rise + video scale
      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          if (headlineRef.current) {
            gsap.set(headlineRef.current, { y: p * -80, opacity: 1 - p * 1.5 });
          }
          if (subtitleRef.current) {
            gsap.set(subtitleRef.current, { y: p * -50, opacity: 1 - p * 2 });
          }
          if (ctaRef.current) {
            gsap.set(ctaRef.current, { y: p * -30, opacity: 1 - p * 2.5 });
          }
        },
      });
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <SectionWrapper
      id="hero"
      style={{
        background: "var(--gradient-dark)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      {/* Ambient Hero Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.25,
          pointerEvents: "none",
        }}
      >
        <source src="/videos/hero-ambient.mp4" type="video/mp4" />
      </video>

      {/* Parallax blue glow orb */}
      <ParallaxLayer speed="slow" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", top: "15%", left: "50%",
          transform: "translate(-50%, 0)",
          width: 800, height: 800,
          background: "var(--gradient-glow)",
          borderRadius: "50%", filter: "blur(100px)",
        }} />
      </ParallaxLayer>

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Col span={12}>
          <p
            id="hero-label"
            style={{
              opacity: 0,
              fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase",
              color: "var(--philips-blue)", marginBottom: 28, fontWeight: 600,
            }}
          >
            Philips Innovation
          </p>

          <div ref={headlineRef} style={{ opacity: 0 }}>
            <h1 className="text-hero" style={{ marginBottom: 24 }}>
              Technology that<br />
              <span style={{ color: "var(--philips-blue)" }} className="text-glow">
                improves lives.
              </span>
            </h1>
          </div>

          <p
            ref={subtitleRef}
            className="text-sub"
            style={{ opacity: 0, color: "rgba(255,255,255,0.6)", maxWidth: 520, margin: "0 auto 48px" }}
          >
            An immersive journey into the future of healthcare,<br />
            AI diagnostics, and connected living.
          </p>

          <div ref={ctaRef} style={{ opacity: 0, display: "flex", gap: 16, justifyContent: "center" }}>
            <MagneticButton variant="primary" href="#innovation">Explore Innovation →</MagneticButton>
            <MagneticButton variant="outline" href="#products">View Products</MagneticButton>
          </div>

          {/* Scroll cue line */}
          <div ref={scrollLineRef} style={{ opacity: 0, marginTop: 72, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 1, height: 48, transformOrigin: "top center", background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.25))" }} />
            <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>Scroll</span>
          </div>
        </Col>
      </Container>
    </SectionWrapper>
  );
}
