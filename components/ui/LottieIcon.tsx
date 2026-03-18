"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

interface LottieIconProps {
  src: string;
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export function LottieIcon({ src, size = 64, className, style }: LottieIconProps) {
  const [animationData, setAnimationData] = useState<any>(null);

  useEffect(() => {
    fetch(src)
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch((err) => console.error("Failed to load Lottie animation:", err));
  }, [src]);

  if (!animationData) {
    return (
      <div 
        style={{ width: size, height: size, ...style }} 
        className={className}
      />
    );
  }

  return (
    <div style={{ width: size, height: size, ...style }} className={className}>
      <Lottie animationData={animationData} loop={true} />
    </div>
  );
}
