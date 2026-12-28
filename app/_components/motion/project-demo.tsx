"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useMotionPaused } from "./motion-store";
import type { ProjectScrollProps } from "./scenes/project-scroll";
import { useNear } from "./use-near";

const Scene = dynamic(() => import("./scenes/project-scroll"), { ssr: false });

// Lapisan di atas mockup statis: baru muncul setelah gambar halaman penuhnya selesai diunduh.
export function ProjectDemo(props: ProjectScrollProps) {
  const [box, near] = useNear<HTMLDivElement>();
  const paused = useMotionPaused();
  const [ready, setReady] = useState(false);
  const { desktop, mobile } = props;
  const wanted = near && !paused;

  useEffect(() => {
    if (!wanted) return;
    let active = true;
    const load = (src: string) => {
      const image = new window.Image();
      image.src = src;
      return image.decode();
    };
    Promise.all([load(desktop.src), load(mobile.src)])
      .then(() => active && setReady(true))
      .catch(() => {
        // Gambar gagal diunduh: mockup statis tetap tampil.
      });
    return () => {
      active = false;
    };
  }, [wanted, desktop.src, mobile.src]);

  return (
    <div ref={box} aria-hidden="true" className="absolute inset-0">
      {ready && <Scene {...props} />}
    </div>
  );
}
