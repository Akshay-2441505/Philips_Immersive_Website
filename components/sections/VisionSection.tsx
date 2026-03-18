"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container, Col } from "@/components";

gsap.registerPlugin(ScrollTrigger);

export function VisionSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);
  const text3Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CSS Native sticky instead of GSAP pin to prevent Lenis blanking conflicts
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerRef.current,
          start: "top top",
          end: "bottom bottom", // Ties to the 300vh outer wrapper
          scrub: 1,
        }
      });

      tl.fromTo(text1Ref.current, 
          { opacity: 0.1, filter: "blur(12px)", scale: 0.95 }, 
          { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1 }
        )
        .to(text1Ref.current, { opacity: 0.4, filter: "blur(4px)", scale: 1.02, duration: 1 }, "+=0.3")
        .fromTo(text2Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
        .fromTo(text3Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.2")
        .to({}, { duration: 1 }); // Hold state mapping before exiting section
    }, outerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={outerRef} id="innovation" style={{ height: "300vh", position: "relative" }}>
      <div 
        ref={containerRef} 
        style={{ 
          position: "sticky",
          top: 0,
          background: "#000",
          height: "100vh", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          overflow: "hidden" 
        }}
      >
         {/* Ambient deep glow */}
         <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "90vw", height: "90vw", background: "radial-gradient(circle, rgba(10,110,209,0.06) 0%, transparent 60%)", filter: "blur(120px)", pointerEvents: "none" }} />
         
         <Container style={{ zIndex: 1, textAlign: "center" }}>
           <Col span={12}>
             <p style={{ fontSize: 11, letterSpacing: "0.4em", color: "var(--philips-blue)", textTransform: "uppercase", marginBottom: 32, fontWeight: 600 }}>
               Our Vision
             </p>
             
             <h2 ref={text1Ref} style={{ fontSize: "clamp(36px, 7vw, 100px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 48, color: "#fff", textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
               Healthcare is evolving.
             </h2>
             
             <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
               <p ref={text2Ref} style={{ fontSize: "clamp(20px, 3vw, 40px)", color: "rgba(255,255,255,0.6)", fontWeight: 500, letterSpacing: "-0.01em" }}>
                 Technology is transforming lives.
               </p>
               <p ref={text3Ref} style={{ fontSize: "clamp(20px, 3vw, 40px)", color: "rgba(255,255,255,0.95)", fontWeight: 600, letterSpacing: "-0.01em" }}>
                 Philips is leading that transformation.
               </p>
             </div>
           </Col>
         </Container>
      </div>
    </div>
  );
}
