"use client";

import { useRef, useCallback } from "react";
import { gsap } from "gsap";
import { useExperienceStore } from "@/lib/store";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  onClick?: () => void;
  href?: string;
  strength?: number; // magnetic pull strength (default 0.35)
}

export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  onClick,
  href,
  strength = 0.35,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const { reducedMotion, setCursorHovering } = useExperienceStore();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reducedMotion || !buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      gsap.to(buttonRef.current, {
        x: dx,
        y: dy,
        duration: 0.4,
        ease: "power2.out",
      });
    },
    [reducedMotion, strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
    setCursorHovering(false);
  }, [setCursorHovering]);

  const handleMouseEnter = useCallback(() => {
    setCursorHovering(true);
  }, [setCursorHovering]);

  const variantClass =
    variant === "primary"
      ? "btn-magnetic"
      : variant === "outline"
        ? "btn-magnetic btn-outline"
        : "btn-ghost";

  const Tag = href ? "a" : "button";

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={buttonRef as any}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`${variantClass} ${className}`}
      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
    >
      {children}
    </Tag>
  );
}
