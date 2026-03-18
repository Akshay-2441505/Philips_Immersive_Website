"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { useExperienceStore } from "@/lib/store";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Wraps page content and plays a cinematic fade+scale entry animation on mount.
 * Also exposes a global `window.__triggerPageExit()` for nav transitions.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useExperienceStore();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !overlayRef.current) return;

    const tl = gsap.timeline();

    // Entry: overlay sweeps away revealing content
    tl.fromTo(
      overlayRef.current,
      { scaleY: 1, transformOrigin: "top center" },
      { scaleY: 0, duration: 0.8, ease: "power4.inOut" }
    ).fromTo(
      wrapRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.3"
    );

    // Expose exit trigger globally for navigation links
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).__triggerPageExit = (onComplete: () => void) => {
      gsap.to(overlayRef.current, {
        scaleY: 1,
        transformOrigin: "bottom center",
        duration: 0.6,
        ease: "power4.inOut",
        onComplete,
      });
    };

    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (window as any).__triggerPageExit;
    };
  }, [reducedMotion]);

  return (
    <>
      {/* Cinematic overlay curtain */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          background: "var(--near-black)",
          zIndex: 9990,
          pointerEvents: "none",
          transformOrigin: "top center",
        }}
      />
      <div ref={wrapRef}>{children}</div>
    </>
  );
}
