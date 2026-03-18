import { create } from "zustand";

// ============================================================
// PHILIPS IMMERSIVE — Global State Store (Zustand)
// ============================================================

interface ExperienceState {
  // Scroll
  scrollProgress: number;
  currentSection: number;

  // Audio
  audioEnabled: boolean;

  // Loading
  isLoaded: boolean;
  loadProgress: number;

  // Reduced Motion (accessibility)
  reducedMotion: boolean;

  // Cursor
  cursorX: number;
  cursorY: number;
  cursorIsHovering: boolean;

  // Actions
  setScrollProgress: (progress: number) => void;
  setCurrentSection: (section: number) => void;
  toggleAudio: () => void;
  setLoaded: (loaded: boolean) => void;
  setLoadProgress: (progress: number) => void;
  setReducedMotion: (value: boolean) => void;
  setCursor: (x: number, y: number) => void;
  setCursorHovering: (hovering: boolean) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  // Initial state
  scrollProgress: 0,
  currentSection: 0,
  audioEnabled: false,
  isLoaded: false,
  loadProgress: 0,
  reducedMotion: false,
  cursorX: 0,
  cursorY: 0,
  cursorIsHovering: false,

  // Actions
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setCurrentSection: (section) => set({ currentSection: section }),
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  setLoadProgress: (progress) => set({ loadProgress: progress }),
  setReducedMotion: (value) => set({ reducedMotion: value }),
  setCursor: (x, y) => set({ cursorX: x, cursorY: y }),
  setCursorHovering: (hovering) => set({ cursorIsHovering: hovering }),
}));
