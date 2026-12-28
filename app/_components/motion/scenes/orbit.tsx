"use client";

import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LoopPlayer } from "../loop-player";

const SIZE = 640;
const LOOP = 600;
const WAVE = 120;

// ring: jari-jari lintasan; at: posisi awal dalam derajat; turn: jumlah putaran per loop.
const satellites = [
  { label: "PHP", ring: 264, at: 200, turn: 1 },
  { label: "Laravel", ring: 264, at: 290, turn: 1 },
  { label: "MySQL", ring: 264, at: 20, turn: 1 },
  { label: "Next.js", ring: 264, at: 110, turn: 1 },
  { ring: 306, at: 20, turn: -2 },
  { ring: 306, at: 140, turn: -2 },
  { ring: 306, at: 260, turn: -2 },
];

// Gelombang tipis yang terus melebar dari belakang foto.
function Waves() {
  const frame = useCurrentFrame();
  return [0, 1, 2].map((index) => {
    const progress = (frame / WAVE + index / 3) % 1;
    return (
      <div
        key={index}
        className="absolute inset-0 rounded-full border-2 border-flame"
        style={{ scale: interpolate(progress, [0, 1], [0.66, 1]), opacity: 0.55 * (1 - progress) }}
      />
    );
  });
}

// Ekor cahaya yang berputar di lintasan luar.
function Comet() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      className="absolute inset-[52px] rounded-full bg-[conic-gradient(from_0deg,transparent_55%,var(--color-flame))] mask-[radial-gradient(closest-side,transparent_calc(100%-5px),#000_calc(100%-4px))]"
      style={{ rotate: interpolate(frame, [0, durationInFrames], ["0deg", "1080deg"]) }}
    />
  );
}

function Disc() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      className="absolute inset-[14%] rounded-full bg-linear-160 from-flame to-flame/0 to-85%"
      style={{ scale: 1 + 0.025 * Math.sin((frame / durationInFrames) * Math.PI * 10) }}
    />
  );
}

function Satellites() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return satellites.map(({ label, ring, at, turn }) => {
    const angle = interpolate(frame, [0, durationInFrames], [at, at + 360 * turn]) * (Math.PI / 180);
    return (
      <div
        key={`${ring}-${at}`}
        className="absolute top-1/2 left-1/2"
        style={{ translate: `calc(${Math.cos(angle) * ring}px - 50%) calc(${Math.sin(angle) * ring}px - 50%)` }}
      >
        {label ? (
          <span className="block rounded-full bg-white px-5 py-2 text-2xl font-semibold text-coal">{label}</span>
        ) : (
          <span className="block size-3.5 rounded-full bg-flame" />
        )}
      </div>
    );
  });
}

function Orbit() {
  return (
    <AbsoluteFill>
      <Waves />
      <Disc />
      <div className="absolute inset-[54px] rounded-full border border-white/20" />
      <Comet />
      <Satellites />
    </AbsoluteFill>
  );
}

export default function OrbitPlayer() {
  return <LoopPlayer scene={Orbit} width={SIZE} height={SIZE} durationInFrames={LOOP} />;
}
