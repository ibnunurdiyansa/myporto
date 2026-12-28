"use client";

import { toggleMotion, useMotionPaused } from "./motion-store";

export function MotionToggle() {
  const paused = useMotionPaused();

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-label={paused ? "Putar animasi" : "Jeda animasi"}
      className="grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-card"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M8 5.5v13l10.5-6.5Z" : "M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z"} />
      </svg>
    </button>
  );
}
