"use client";

import { SectionWrapper, Container, Col, AnimatedText, MagneticButton, ParallaxLayer } from "@/components";

export function ClosingSection() {
  return (
    <SectionWrapper id="future" style={{ background: "var(--gradient-dark)", textAlign: "center" }}>
      <ParallaxLayer speed="slow" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", bottom: "5%", left: "50%", transform: "translateX(-50%)",
          width: 1000, height: 500,
          background: "var(--gradient-glow)",
          borderRadius: "50%", filter: "blur(100px)", opacity: 0.5,
        }} />
      </ParallaxLayer>

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Col span={8} start={3}>
          <AnimatedText as="p" variant="fade-in" style={{ fontSize: 11, letterSpacing: "0.35em", color: "var(--philips-blue)", textTransform: "uppercase", marginBottom: 24, fontWeight: 600, padding: "120px 0 0" }}>
            The Future
          </AnimatedText>
          <AnimatedText as="div" variant="fade-up">
            <p style={{ fontSize: "clamp(18px, 2.5vw, 26px)", color: "rgba(255,255,255,0.45)", lineHeight: 2 }}>
              The future of healthcare
            </p>
            <p className="text-glow" style={{ color: "var(--philips-blue)", fontSize: "clamp(38px, 5vw, 64px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", margin: "12px 0" }}>
              is intelligent,
            </p>
            <p style={{ fontSize: "clamp(18px, 2.5vw, 26px)", color: "rgba(255,255,255,0.45)", lineHeight: 2, marginBottom: 56 }}>
              connected, and human.
            </p>
          </AnimatedText>
          <AnimatedText as="div" variant="fade-up" delay={0.2}>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <MagneticButton variant="outline" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                Back to Top ↑
              </MagneticButton>
            </div>
          </AnimatedText>

          {/* Philips wordmark */}
          <AnimatedText as="div" variant="fade-in" delay={0.4}>
            <p className="flicker-text" style={{ fontSize: "clamp(48px, 8vw, 120px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginTop: 80, paddingBottom: 60, willChange: "opacity, text-shadow" }}>
              PHILIPS
            </p>
          </AnimatedText>
        </Col>
      </Container>
    </SectionWrapper>
  );
}
