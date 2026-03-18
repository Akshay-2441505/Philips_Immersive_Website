"use client";
import { useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import {
  Navigation,
  CustomCursor,
  ScrollIndicator,
  ScrollProgressBar,
  PageTransition,
  // Sections
  HealthcareSection,
  LightBulbSection,
  VisionSection,
  ProductSection,
  TimelineSection,
  ClosingSection,
  // Layout
  SectionWrapper,
  Container,
  Col,
  AnimatedText,
  MagneticButton,
  ParallaxLayer,
} from "@/components";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Force ScrollTrigger to recalculate all pin heights after the full
  // component tree (including dynamic imports) has rendered.
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      {/* ── Cinematic loading screen ────────────────────────── */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <PageTransition>
        {/* ── Global UI chrome ─────────────────────────────── */}
        <ScrollProgressBar />
        <CustomCursor />
        <Navigation />
        <ScrollIndicator />

        <main id="main-content" role="main">
          {/* ════ SECTION 1 — ULTIMATE 3D HERO ═══════════════ */}
          <LightBulbSection />

          {/* ════ SECTION 2 — INNOVATION VISION ═════════════ */}
          <VisionSection />

          {/* ════ SECTION 3 — HEALTHCARE ═════════════════════ */}
          <HealthcareSection />

          {/* ════ SECTION 4 — PRODUCTS ═══════════════════════ */}
          <ProductSection />

          {/* ════ SECTION 5 — INNOVATION TIMELINE ═══════════ */}
          <TimelineSection />

          {/* ════ SECTION 6 — CLOSING ════════════════════════ */}
          <ClosingSection />
        </main>
      </PageTransition>
    </>
  );
}
