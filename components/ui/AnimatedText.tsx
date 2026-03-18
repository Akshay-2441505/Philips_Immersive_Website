"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperienceStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

type AnimatedTextVariant = "fade-up" | "fade-in" | "reveal" | "stagger";

interface AnimatedTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  variant?: AnimatedTextVariant;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  scrub?: boolean; // tie animation to scroll progress
}

export function AnimatedText({
  children,
  as: Tag = "div",
  variant = "fade-up",
  delay = 0,
  className = "",
  style,
  scrub = false,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion } = useExperienceStore();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let from: gsap.TweenVars = {};
    let to: gsap.TweenVars = {};

    switch (variant) {
      case "fade-up":
        from = { opacity: 0, y: 60 };
        to = { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay };
        break;
      case "fade-in":
        from = { opacity: 0 };
        to = { opacity: 1, duration: 1.2, ease: "power2.out", delay };
        break;
      case "reveal":
        from = { opacity: 0, clipPath: "inset(0 100% 0 0)" };
        to = {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.out",
          delay,
        };
        break;
      case "stagger":
        // Split by words for stagger effect
        from = { opacity: 0, y: 30 };
        to = { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" };
        break;
    }

    const tween = gsap.fromTo(el, from, {
      ...to,
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        end: "top 40%",
        scrub: scrub ? 1 : false,
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [variant, delay, reducedMotion, scrub]);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}
