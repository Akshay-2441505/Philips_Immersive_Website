"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionWrapper, Container, Col, AnimatedText } from "@/components";
import { useExperienceStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

export function HealthcareSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const waveRef = useRef<SVGPathElement>(null);
  const { reducedMotion } = useExperienceStore();

  // Animate heartbeat waveform dashes
  useEffect(() => {
    const path = waveRef.current;
    if (!path || reducedMotion) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2.5,
      ease: "power2.inOut",
      repeat: -1,
      scrollTrigger: { trigger: "#healthcare", start: "top 60%", toggleActions: "play pause resume pause" },
    });
  }, [reducedMotion]);

  const panels = [
    {
      id: "imaging",
      icon: "🧬",
      label: "Medical Imaging",
      title: "See the invisible",
      body: "AI-powered 3D scan visualization assists radiologists with real-time pattern recognition, reducing diagnostic time by 60%.",
      visual: (
        <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", borderRadius: 16, overflow: "hidden", background: "rgba(10,110,209,0.06)", border: "1px solid rgba(10,110,209,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 72 }}>🫁</div>
          {/* Scan lines animation */}
          {[...Array(8)].map((_, i) => (
            <div key={i} style={{
              position: "absolute", left: 0, right: 0, height: 1,
              top: `${12 + i * 11}%`,
              background: `rgba(10,110,209,${0.04 + i * 0.015})`,
            }} />
          ))}
          <div style={{ position: "absolute", top: "15%", left: 0, right: 0, height: 2, background: "rgba(10,110,209,0.4)", boxShadow: "0 0 12px rgba(10,110,209,0.5)", animation: "scanLine 3s linear infinite" }} />
          <style>{`@keyframes scanLine { 0%{top:15%} 100%{top:85%} }`}</style>
        </div>
      ),
    },
    {
      id: "ai",
      icon: "🤖",
      label: "AI Diagnostics",
      title: "Intelligence at scale",
      body: "Data nodes map patient patterns, predict outcomes and flag anomalies with 94% accuracy — before symptoms appear.",
      visual: (
        <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", borderRadius: 16, overflow: "hidden", background: "rgba(10,110,209,0.06)", border: "1px solid rgba(10,110,209,0.15)" }}>
          <svg viewBox="0 0 300 230" style={{ width: "100%", height: "100%" }}>
            {[[150,115],[80,60],[220,60],[60,160],[240,160],[150,200],[100,110],[200,110]].map(([x,y],i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={8} fill="rgba(10,110,209,0.5)" stroke="rgba(10,110,209,0.8)" strokeWidth={1.5}>
                  <animate attributeName="r" values="8;11;8" dur={`${1.5+i*0.3}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ))}
            {[[150,115,80,60],[150,115,220,60],[150,115,60,160],[150,115,240,160],[80,60,100,110],[220,60,200,110]].map(([x1,y1,x2,y2],i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(10,110,209,0.25)" strokeWidth={1} />
            ))}
          </svg>
        </div>
      ),
    },
    {
      id: "monitor",
      icon: "❤️",
      label: "Patient Monitoring",
      title: "Always connected",
      body: "Continuous vital signs monitoring with instant alerts keeps every patient connected to the care they need, wherever they are.",
      visual: (
        <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", borderRadius: 16, overflow: "hidden", background: "#0a0d0f", border: "1px solid rgba(255,80,80,0.15)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <svg viewBox="0 0 300 120" style={{ width: "100%" }}>
            <path
              ref={waveRef}
              d="M0,60 L50,60 L65,60 L75,20 L85,100 L95,30 L105,90 L115,60 L165,60 L180,60 L190,25 L200,95 L210,35 L220,85 L230,60 L300,60"
              fill="none"
              stroke="#ff4466"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={230} cy={60} r={4} fill="#ff4466">
              <animate attributeName="opacity" values="1;0;1" dur="0.8s" repeatCount="indefinite" />
            </circle>
          </svg>
          <div style={{
            position: "absolute", top: 12, right: 16,
            fontSize: 11, letterSpacing: "0.1em", color: "#ff4466",
            fontWeight: 600,
          }}>
            ♥ 72 BPM
          </div>
        </div>
      ),
    },
  ];

  return (
    <SectionWrapper
      id="healthcare"
      ref={sectionRef as React.Ref<HTMLElement>}
      style={{ background: "var(--near-black)" }}
    >
      <Container style={{ padding: "120px 48px" }}>
        <Col span={12}>
          <AnimatedText as="p" variant="fade-in" style={{ fontSize: 11, letterSpacing: "0.35em", color: "var(--philips-blue)", textTransform: "uppercase", marginBottom: 20, fontWeight: 600, textAlign: "center" }}>
            Healthcare Technology
          </AnimatedText>
          <AnimatedText as="h2" variant="fade-up" className="text-section" style={{ textAlign: "center", marginBottom: 72 }}>
            Medical innovation at scale
          </AnimatedText>
        </Col>

        {panels.map((panel, i) => (
          <Col key={panel.id} span={4}>
            <AnimatedText as="div" variant="fade-up" delay={i * 0.12}>
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, overflow: "hidden", transition: "border-color 0.3s ease" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(10,110,209,0.4)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
              >
                {/* Visual */}
                <div style={{ padding: 24 }}>{panel.visual}</div>
                {/* Text */}
                <div style={{ padding: "0 24px 28px" }}>
                  <p style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--philips-blue)", fontWeight: 600, marginBottom: 8 }}>{panel.label}</p>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em" }}>{panel.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.75, fontSize: 14 }}>{panel.body}</p>
                </div>
              </div>
            </AnimatedText>
          </Col>
        ))}
      </Container>
    </SectionWrapper>
  );
}
