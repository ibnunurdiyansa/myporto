import { useSyncExternalStore } from "react";

// Satu sakelar jeda untuk semua animasi Remotion di halaman.
let choice: boolean | null = null;
const listeners = new Set<() => void>();
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(QUERY);
  listeners.add(listener);
  media.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", listener);
  };
}

const isPaused = () => choice ?? window.matchMedia(QUERY).matches;

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, isPaused, () => false);
}

export function toggleMotion() {
  choice = !isPaused();
  listeners.forEach((listener) => listener());
}
