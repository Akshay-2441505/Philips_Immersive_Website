"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useExperienceStore } from "@/lib/store";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean; // enable lift on hover
  glow?: boolean;  // enable blue glow on hover
  style?: React.CSSProperties;
}

export function GlassCard({
  children,
  className = "",
  hover = true,
  glow = false,
  style,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useExperienceStore();

  const handleMouseEnter = () => {
    if (reducedMotion || !hover || !cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -8,
      scale: 1.01,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!hover || !cardRef.current) return;
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`glass ${glow ? "glow-blue" : ""} ${className}`}
      style={{
        willChange: "transform",
        cursor: hover ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
