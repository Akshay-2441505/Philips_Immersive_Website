"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useExperienceStore } from "@/lib/store";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, cursorIsHovering } = useExperienceStore();

  useEffect(() => {
    if (reducedMotion) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows immediately
      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.05,
        ease: "none",
      });

      // Ring follows with lag for trail effect
      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.18,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [reducedMotion]);

  // Scale ring on hover
  useEffect(() => {
    if (!ringRef.current) return;
    gsap.to(ringRef.current, {
      scale: cursorIsHovering ? 1.8 : 1,
      borderColor: cursorIsHovering
        ? "var(--philips-blue)"
        : "rgba(255,255,255,0.5)",
      duration: 0.3,
      ease: "power2.out",
    });
  }, [cursorIsHovering]);

  if (reducedMotion) return null;

  const baseStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    pointerEvents: "none",
    zIndex: 9999,
    borderRadius: "50%",
    transform: "translate(-50%, -50%)",
  };

  return (
    <>
      {/* Small dot */}
      <div
        ref={dotRef}
        style={{
          ...baseStyle,
          width: 6,
          height: 6,
          background: "var(--philips-blue)",
        }}
      />
      {/* Lagging ring */}
      <div
        ref={ringRef}
        style={{
          ...baseStyle,
          width: 36,
          height: 36,
          border: "1.5px solid rgba(255,255,255,0.5)",
          background: "transparent",
        }}
      />
    </>
  );
}
