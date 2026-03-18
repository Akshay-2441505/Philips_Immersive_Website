"use client";

import { useRef, useEffect } from "react";
import { useExperienceStore } from "@/lib/store";

interface FullBleedVideoProps {
  src: string;
  fallbackSrc?: string; // WebM fallback
  poster?: string;
  overlayOpacity?: number; // 0–1 dark overlay
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function FullBleedVideo({
  src,
  fallbackSrc,
  poster,
  overlayOpacity = 0.45,
  style,
  children,
}: FullBleedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { reducedMotion } = useExperienceStore();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay blocked — still shows poster
      });
    }
  }, [reducedMotion]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        ...style,
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
        aria-hidden="true"
      >
        {fallbackSrc && <source src={fallbackSrc} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(6, 10, 15, ${overlayOpacity})`,
        }}
      />

      {/* Blue-tinted gradient overlay (bottom) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, transparent 40%, rgba(6,10,15,0.8) 100%)",
        }}
      />

      {/* Content layer */}
      {children && (
        <div style={{ position: "relative", zIndex: 1, height: "100%" }}>
          {children}
        </div>
      )}
    </div>
  );
}
