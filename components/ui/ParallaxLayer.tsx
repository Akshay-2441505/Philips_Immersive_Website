"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperienceStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

type ParallaxSpeed = "slow" | "medium" | "fast" | number;

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: ParallaxSpeed; // negative = moves opposite to scroll (depth)
  className?: string;
  style?: React.CSSProperties;
  direction?: "vertical" | "horizontal";
}

const SPEED_MAP: Record<string, number> = {
  slow: 0.15,
  medium: 0.35,
  fast: 0.6,
};

export function ParallaxLayer({
  children,
  speed = "medium",
  className = "",
  style,
  direction = "vertical",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useExperienceStore();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const multiplier = typeof speed === "number" ? speed : SPEED_MAP[speed];
    const prop = direction === "vertical" ? "yPercent" : "xPercent";

    const tween = gsap.to(el, {
      [prop]: multiplier * -100,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement ?? el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed, direction, reducedMotion]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        willChange: "transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
