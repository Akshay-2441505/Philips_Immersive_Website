"use client";

import React from "react";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  id?: string;
  className?: string;
  fullHeight?: boolean;
  style?: React.CSSProperties;
}

export const SectionWrapper = React.forwardRef<HTMLElement, SectionWrapperProps>(
  function SectionWrapper({ children, id, className = "", fullHeight = true, style, ...rest }, ref) {
    return (
      <section
        ref={ref}
        id={id}
        className={`section-full ${className}`}
        style={{
          minHeight: fullHeight ? "100vh" : undefined,
          position: "relative",
          overflow: "hidden",
          ...style,
        }}
        {...rest}
      >
        {children}
      </section>
    );
  }
);

// ──────────────────────────────────────────────────────
// 12-column inner grid container
// ──────────────────────────────────────────────────────
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Container({ children, className = "", style }: ContainerProps) {
  return (
    <div className={`container-grid ${className}`} style={style}>
      {children}
    </div>
  );
}

// ──────────────────────────────────────────────────────
// Column span helper (1–12)
// ──────────────────────────────────────────────────────
interface ColProps {
  children: React.ReactNode;
  span?: number; // 1–12 columns
  start?: number; // grid-column-start
  className?: string;
  style?: React.CSSProperties;
}

export function Col({ children, span = 12, start, className = "", style }: ColProps) {
  return (
    <div
      className={className}
      style={{
        gridColumn: start ? `${start} / span ${span}` : `span ${span}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
