"use client";

import { useRef, useEffect, useState } from "react";
import { AnimatedText } from "@/components";

const PRODUCTS = [
  {
    id: "sonicare",
    name: "Philips Sonicare",
    category: "Oral Health",
    tag: "Sonic Technology",
    emoji: "🦷",
    color: "#0a6ed1",
    features: ["AI brushing guidance", "Pressure sensor", "32,000 strokes/min", "4-week battery"],
    description: "The world's most advanced electric toothbrush with real-time AI brushing coaching.",
  },
  {
    id: "smartsleep",
    name: "SmartSleep",
    category: "Sleep Care",
    tag: "Sleep Enhancement",
    emoji: "🌙",
    color: "#5b3fa0",
    features: ["EEG sleep tracking", "Tones boost deep sleep", "Smart alarm", "App coaching"],
    description: "Clinical-grade sleep improvement with real-time brainwave detection.",
  },
  {
    id: "hue",
    name: "Philips Hue",
    category: "Smart Lighting",
    tag: "Connected Light",
    emoji: "💡",
    color: "#e67e22",
    features: ["16 million colours", "Voice control", "Dynamic scenes", "Energy saving"],
    description: "Transform any space with intelligent adaptive lighting that fits your mood.",
  },
  {
    id: "lumify",
    name: "Lumify",
    category: "Healthcare",
    tag: "Point-of-Care",
    emoji: "🔬",
    color: "#16a085",
    features: ["Smartphone ultrasound", "Crystal-clear imaging", "AI-assisted analysis", "Compact design"],
    description: "World's first smartphone-connected ultrasound for point-of-care diagnostics.",
  },
];

export function ProductSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Physics & Interaction State
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  
  // Mouse tilt variables
  const tiltXRef = useRef(0);
  const tiltYRef = useRef(0);
  const targetTiltXRef = useRef(0);
  const targetTiltYRef = useRef(0);

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let frameId: number;
    const ticker = () => {
      // Momentum & Friction
      if (!isDraggingRef.current) {
        velocityRef.current *= 0.94; // friction
        
        // Idle float (auto-spin slowly) when user isn't interacting
        if (Math.abs(velocityRef.current) < 0.02) {
          velocityRef.current = 0.08; 
        }
      }
      rotationRef.current += velocityRef.current;

      // Smooth Interpolation for Mouse Tilt
      tiltXRef.current += (targetTiltXRef.current - tiltXRef.current) * 0.05;
      tiltYRef.current += (targetTiltYRef.current - tiltYRef.current) * 0.05;

      // Apply CSS transformations to the 3D ring
      if (containerRef.current) {
         // We move the container slightly back so the front card is near the screen plane
         containerRef.current.style.transform = `translateZ(-500px) rotateX(${tiltYRef.current}deg) rotateY(${tiltXRef.current + rotationRef.current}deg)`;
      }

      // Calculate the active index (the card closest to the front)
      const angleStep = 360 / PRODUCTS.length;
      const normRot = ((rotationRef.current % 360) + 360) % 360; 
      const rawIdx = Math.round((360 - normRot) / angleStep) % PRODUCTS.length;
      const idx = rawIdx < 0 ? rawIdx + PRODUCTS.length : rawIdx;
      
      setActiveIdx((prev) => (prev !== idx ? idx : prev));

      frameId = requestAnimationFrame(ticker);
    };
    
    frameId = requestAnimationFrame(ticker);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    
    // Optional: capture pointer to keep tracking if cursor leaves element
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    // 1. Calculate global mouse tilt relative to center of screen
    const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
    targetTiltXRef.current = x * 8; // subtle 8 deg max tilt
    targetTiltYRef.current = y * -8;

    // 2. Handle Dragging Rotation
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velocityRef.current = deltaX * 0.25; // Drag sensitivity
    rotationRef.current += velocityRef.current;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  // Bring a specific card to the front smoothly
  const handleCardClick = (i: number, e: React.MouseEvent) => {
    // Prevent bringing to front if they were just dragging
    if (Math.abs(velocityRef.current) > 2) return; 

    const angleStep = 360 / PRODUCTS.length;
    const targetAngle = 360 - (i * angleStep);
    
    let diff = (targetAngle - (rotationRef.current % 360)) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    
    // Instead of a GSAP tween, we just snap the rotation and clear velocity
    rotationRef.current += diff; 
    velocityRef.current = 0;
  };

  return (
    <div 
      id="products"
      style={{ 
        background: "var(--near-black)",
        position: "relative",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden" 
      }}
    >
      {/* Header */}
      <div style={{ paddingTop: "96px", textAlign: "center", position: "relative", zIndex: 10 }}>
        <AnimatedText as="p" variant="fade-in" style={{ fontSize: 11, letterSpacing: "0.35em", color: "var(--philips-blue)", textTransform: "uppercase", marginBottom: 20, fontWeight: 600 }}>
          Interactive Showcase
        </AnimatedText>
        <AnimatedText as="h2" variant="fade-up" className="text-section">
          Flagship products
        </AnimatedText>
        <AnimatedText as="p" variant="fade-up" delay={0.1} className="text-sub" style={{ color: "rgba(255,255,255,0.38)", marginTop: 10 }}>
          Drag to rotate • Click to focus
        </AnimatedText>
      </div>

      {/* 3D Carousel Viewport */}
      <div 
        style={{ 
          flex: 1, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          perspective: "1200px",
          touchAction: "none", // Prevent native scrolling when dragging
          cursor: isDraggingRef.current ? "grabbing" : "grab"
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* The Rotating Ring */}
        <div 
          ref={containerRef}
          style={{ 
            width: 340, 
            height: 480, 
            transformStyle: "preserve-3d", 
            willChange: "transform",
            position: "relative"
          }}
        >
          {PRODUCTS.map((product, i) => {
            const isActive = i === activeIdx;
            const angleStep = 360 / PRODUCTS.length;
            const angle = i * angleStep;
            
            return (
              <div
                key={product.id}
                onClick={(e) => handleCardClick(i, e)}
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: `rotateY(${angle}deg) translateZ(480px)`,
                  background: isActive ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                  border: isActive ? `1px solid ${product.color}80` : "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 24,
                  padding: 36,
                  transition: "all 0.4s ease",
                  transformStyle: "preserve-3d",
                  boxShadow: isActive ? `0 24px 64px ${product.color}25, inset 0 0 32px ${product.color}15` : "none",
                  opacity: isActive ? 1 : 0.4,
                  filter: isActive ? "blur(0px) brightness(1.1)" : "blur(2px) brightness(0.6)",
                  // Micro interaction on hover is handled by CSS hover or user interaction
                }}
                onMouseEnter={e => {
                  if(!isActive) return;
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = `rotateY(${angle}deg) translateZ(520px) translateY(-10px)`; // Lift up and Z
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = `rotateY(${angle}deg) translateZ(480px) translateY(0px)`;
                }}
              >
                {/* Product Focus Ring inside the card */}
                <div style={{ position: "absolute", top: -56, right: -56, width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle,${product.color}35 0%,transparent 70%)`, pointerEvents: "none" }} />
                
                <span style={{ fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase", color: product.color, fontWeight: 700, background: `${product.color}18`, padding: "4px 10px", borderRadius: 100, border: `1px solid ${product.color}30` }}>
                  {product.tag}
                </span>
                
                <div style={{ fontSize: 72, margin: "24px 0 20px", lineHeight: 1, 
                  transform: isActive ? "translateZ(30px) scale(1.1)" : "translateZ(0px)", 
                  transition: "transform 0.4s ease",
                  filter: isActive ? `drop-shadow(0 12px 24px ${product.color}40)` : "none"
                }}>
                  {product.emoji}
                </div>
                
                <h3 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 6, transform: "translateZ(20px)" }}>{product.name}</h3>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", marginBottom: 16 }}>{product.category}</p>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, marginBottom: 24, transform: "translateZ(10px)" }}>{product.description}</p>
                
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {product.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "rgba(255,255,255,0.62)", transform: "translateZ(5px)" }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: product.color, flexShrink: 0, boxShadow: `0 0 8px ${product.color}` }} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* NOTE: Learn more button explicitly removed as per requirements for single-page site */}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
