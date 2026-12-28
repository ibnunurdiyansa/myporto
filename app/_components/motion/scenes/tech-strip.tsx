"use client";

import { useEffect, useRef, useState } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LoopPlayer } from "../loop-player";
import { TechStripSkeleton } from "../motion-skeletons";

const HEIGHT = 64;
const items = ["PHP Native", "Laravel", "MySQL", "Desain database", "HTML", "CSS", "JavaScript", "React", "Next.js", "Python"];

function TechStrip() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill className="justify-center">
      <div
        className="flex w-max"
        style={{ translate: interpolate(frame, [0, durationInFrames], ["0% 0px", "-50% 0px"]) }}
      >
        {[0, 1].flatMap((copy) =>
          items.map((item) => (
            <span
              key={`${copy}-${item}`}
              className="mr-4 rounded-full bg-raised px-6 py-3 text-lg font-semibold whitespace-nowrap text-ink"
            >
              {item}
            </span>
          )),
        )}
      </div>
    </AbsoluteFill>
  );
}

// Lebar komposisi mengikuti layar supaya ukuran tulisannya tetap sama di ponsel.
export default function TechStripPlayer() {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute inset-0">
      {width > 0 ? (
        <LoopPlayer scene={TechStrip} width={width} height={HEIGHT} durationInFrames={1200} />
      ) : (
        <TechStripSkeleton />
      )}
    </div>
  );
}
