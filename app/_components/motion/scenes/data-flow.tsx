"use client";

import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LoopPlayer } from "../loop-player";

const ease = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.bezier(0.16, 1, 0.3, 1),
} as const;
const linear = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Data contoh: satu barang diisi di formulir, tersimpan di tabel, lalu masuk laporan.
const rows = [
  { name: "Pensil", stock: 40 },
  { name: "Penghapus", stock: 15 },
];
const added = { name: "Buku tulis", stock: 24 };

function Typed({ text, start }: { text: string; start: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = Math.round(
    interpolate(frame, [start * fps, start * fps + text.length * 2], [0, text.length], linear),
  );
  return <>{text.slice(0, count)}</>;
}

function SaveButton() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      className="mt-4 rounded-full bg-brick py-2.5 text-center text-lg font-semibold text-white"
      style={{ scale: interpolate(frame, [2 * fps, 2.15 * fps, 2.4 * fps], [1, 0.92, 1], linear) }}
    >
      Simpan
    </div>
  );
}

function Form() {
  return (
    <div className="absolute top-0 left-0 h-[258px] w-[272px] rounded-3xl bg-raised p-5 text-lg text-ink">
      <p className="text-base text-muted">Barang</p>
      <p className="mt-1 h-11 rounded-xl bg-card px-3 leading-11 font-semibold">
        <Typed text={added.name} start={0.4} />
      </p>
      <p className="mt-2 text-base text-muted">Stok</p>
      <p className="mt-1 h-11 rounded-xl bg-card px-3 leading-11 font-semibold">
        <Typed text={String(added.stock)} start={1.3} />
      </p>
      <SaveButton />
    </div>
  );
}

function Packet() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <div className="absolute top-[128px] left-[272px] w-[40px] border-t-2 border-dashed border-muted" />
      <div
        className="absolute top-[121px] left-[266px] size-4 rounded-full bg-flame"
        style={{
          opacity: interpolate(frame, [2.2 * fps, 2.3 * fps, 2.9 * fps, 3 * fps], [0, 1, 1, 0], linear),
          translate: interpolate(frame, [2.2 * fps, 3 * fps], ["0px 0px", "38px 0px"], ease),
        }}
      />
    </>
  );
}

function NewRow() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      className="flex justify-between rounded-xl bg-mint px-3 py-2.5 font-semibold text-coal"
      style={{
        opacity: interpolate(frame, [2.9 * fps, 3.3 * fps], [0, 1], ease),
        translate: interpolate(frame, [2.9 * fps, 3.5 * fps], ["-24px 0px", "0px 0px"], ease),
      }}
    >
      <span>{added.name}</span>
      <span>{added.stock}</span>
    </div>
  );
}

function Table() {
  return (
    <div className="absolute top-0 right-0 h-[258px] w-[328px] rounded-3xl bg-raised p-5 text-lg text-ink">
      <p className="mb-3 flex justify-between px-3 text-base text-muted">
        <span>Database</span>
        <span>Stok</span>
      </p>
      {rows.map((row) => (
        <div key={row.name} className="flex justify-between border-b border-line px-3 py-2.5">
          <span>{row.name}</span>
          <span>{row.stock}</span>
        </div>
      ))}
      <div className="mt-2">
        <NewRow />
      </div>
    </div>
  );
}

function Bar({ value, delay, fresh }: { value: number; delay: number; fresh?: boolean }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div className="h-4 flex-1 rounded-full bg-card">
      <div
        className={`h-full rounded-full ${fresh ? "bg-brick" : "bg-muted"}`}
        style={{
          width: `${interpolate(frame, [delay * fps, (delay + 0.9) * fps], [0, (value / 40) * 100], ease)}%`,
        }}
      />
    </div>
  );
}

function Report() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[166px] rounded-3xl bg-raised p-5 text-lg text-ink">
      <p className="text-base text-muted">Laporan stok</p>
      <div className="mt-1.5 space-y-1">
        {[...rows, added].map((row, index) => (
          <div key={row.name} className="flex items-center gap-3">
            <span className="w-28">{row.name}</span>
            <Bar value={row.stock} delay={index === 2 ? 3.6 : 0.2} fresh={index === 2} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DataFlow() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(frame, [0, 10, durationInFrames - 12, durationInFrames - 1], [0, 1, 1, 0], linear),
      }}
    >
      <Form />
      <Table />
      <Packet />
      <Report />
    </AbsoluteFill>
  );
}

export default function DataFlowPlayer() {
  return <LoopPlayer scene={DataFlow} width={640} height={440} durationInFrames={240} restFrame={170} />;
}
