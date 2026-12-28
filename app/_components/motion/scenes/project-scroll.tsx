"use client";

import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { LoopPlayer } from "../loop-player";

type Screen = { src: string; width: number; height: number };
export type ProjectScrollProps = { desktop: Screen; mobile: Screen; flip: boolean };

// Ukuran ini sama dengan mockup statis di ui/device-mockup.tsx.
const WIDTH = 800;
const HEIGHT = 520;
const LOOP = 420;

const stops = [0, 40, 95, 135, 190, 230, 285, 330, 385, LOOP];
const depth = [0, 0, 0.34, 0.34, 0.68, 0.68, 1, 1, 0, 0];
const smooth = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.bezier(0.65, 0, 0.35, 1),
} as const;

function ScrollingPage({ screen, width, height, delay }: { screen: Screen; width: number; height: number; delay: number }) {
  const frame = useCurrentFrame();
  const distance = Math.max(0, (screen.height / screen.width) * width - height);
  return (
    <Img
      src={screen.src}
      className="block w-full max-w-none"
      style={{ translate: `0 ${-distance * interpolate(frame - delay, stops, depth, smooth)}px` }}
    />
  );
}

function Cursor() {
  const frame = useCurrentFrame();
  return (
    <svg
      viewBox="0 0 24 24"
      className="absolute top-0 left-0 size-9 drop-shadow-lg"
      style={{
        translate: interpolate(
          frame,
          stops,
          ["380px 300px", "380px 300px", "250px 210px", "250px 210px", "430px 250px", "430px 250px", "300px 170px", "300px 170px", "380px 300px", "380px 300px"],
          smooth,
        ),
      }}
    >
      <path d="M5 3l14 8-6 1.6L10 19z" className="fill-flame stroke-white" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectScroll({ desktop, mobile, flip }: ProjectScrollProps) {
  return (
    <AbsoluteFill>
      <div
        className={`absolute top-0 h-[445px] w-[712px] overflow-hidden rounded-2xl border-[5px] border-coal bg-white ring-1 ring-white/25 ${flip ? "right-0" : "left-0"}`}
      >
        <ScrollingPage screen={desktop} width={702} height={435} delay={0} />
        <Cursor />
      </div>
      <div
        className={`absolute bottom-0 h-[348px] w-[168px] overflow-hidden rounded-[28px] border-[6px] border-coal bg-white ring-1 ring-white/25 ${flip ? "left-0" : "right-0"}`}
      >
        <ScrollingPage screen={mobile} width={156} height={336} delay={18} />
      </div>
    </AbsoluteFill>
  );
}

export default function ProjectScrollPlayer(props: ProjectScrollProps) {
  return <LoopPlayer scene={ProjectScroll} inputProps={props} width={WIDTH} height={HEIGHT} durationInFrames={LOOP} />;
}
