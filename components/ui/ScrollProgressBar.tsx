"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useExperienceStore } from "@/lib/store";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const { scrollProgress } = useExperienceStore();

  useEffect(() => {
    if (!barRef.current) return;
    gsap.to(barRef.current, {
      scaleX: scrollProgress,
      duration: 0.1,
      ease: "none",
      overwrite: true,
    });
  }, [scrollProgress]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 9998,
        background: "transparent",
      }}
    >
      <div
        ref={barRef}
        style={{
          height: "100%",
          width: "100%",
          transformOrigin: "left center",
          transform: "scaleX(0)",
          background: "linear-gradient(90deg, var(--philips-blue) 0%, #3a8fe8 60%, rgba(255,255,255,0.8) 100%)",
          boxShadow: "0 0 8px var(--philips-blue-glow)",
        }}
      />
    </div>
  );
}
