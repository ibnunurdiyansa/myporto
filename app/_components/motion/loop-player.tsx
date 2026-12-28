"use client";

import { Player, type PlayerRef } from "@remotion/player";
import { useEffect, useRef, type ComponentType } from "react";
import { useMotionPaused } from "./motion-store";

type Props<Input extends Record<string, unknown>> = {
  scene: ComponentType<Input>;
  inputProps?: Input;
  width: number;
  height: number;
  durationInFrames: number;
  /** Frame yang tampil saat animasi dijeda, dipilih yang gambarnya sudah lengkap. */
  restFrame?: number;
};

export function LoopPlayer<Input extends Record<string, unknown>>({
  scene,
  inputProps,
  width,
  height,
  durationInFrames,
  restFrame = 0,
}: Props<Input>) {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<PlayerRef>(null);
  const paused = useMotionPaused();

  // Animasi hanya berjalan saat terlihat di layar supaya hemat baterai.
  useEffect(() => {
    if (!box.current) return;
    if (paused) {
      player.current?.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) player.current?.play();
      else player.current?.pause();
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [paused]);

  return (
    <div ref={box} inert aria-hidden="true" className="absolute inset-0">
      <Player
        ref={player}
        component={scene as ComponentType<Record<string, unknown>>}
        inputProps={inputProps ?? {}}
        compositionWidth={width}
        compositionHeight={height}
        durationInFrames={durationInFrames}
        initialFrame={restFrame}
        fps={30}
        loop
        initiallyMuted
        numberOfSharedAudioTags={0}
        spaceKeyToPlayOrPause={false}
        acknowledgeRemotionLicense
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
