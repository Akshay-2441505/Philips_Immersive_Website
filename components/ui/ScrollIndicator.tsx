"use client";

import { useExperienceStore } from "@/lib/store";

const SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "innovation", label: "Innovation" },
  { id: "healthcare", label: "Healthcare" },
  { id: "products", label: "Products" },
  { id: "timeline", label: "Timeline" },
  { id: "future", label: "Future" },
  { id: "closing", label: "Closing" },
];

export function ScrollIndicator() {
  const { currentSection } = useExperienceStore();

  const handleClick = (index: number) => {
    const el = document.getElementById(SECTIONS[index].id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Section navigation"
      style={{
        position: "fixed",
        right: 32,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: "var(--z-overlay)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      {SECTIONS.map((section, i) => {
        const isActive = currentSection === i;
        return (
          <button
            key={section.id}
            onClick={() => handleClick(i)}
            title={section.label}
            aria-label={`Go to ${section.label} section`}
            style={{
              width: isActive ? 10 : 6,
              height: isActive ? 10 : 6,
              borderRadius: "50%",
              background: isActive ? "var(--philips-blue)" : "rgba(255,255,255,0.3)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.3s ease",
              boxShadow: isActive ? "0 0 10px var(--philips-blue-glow)" : "none",
            }}
          />
        );
      })}
    </aside>
  );
}
