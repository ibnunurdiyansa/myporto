"use client";

import dynamic from "next/dynamic";
import { DataFlowSkeleton, OrbitSkeleton, TechStripSkeleton } from "./motion-skeletons";
import { useNear } from "./use-near";

const scenes = {
  orbit: { Scene: dynamic(() => import("./scenes/orbit"), { ssr: false, loading: OrbitSkeleton }), Placeholder: OrbitSkeleton },
  dataFlow: { Scene: dynamic(() => import("./scenes/data-flow"), { ssr: false, loading: DataFlowSkeleton }), Placeholder: DataFlowSkeleton },
  techStrip: { Scene: dynamic(() => import("./scenes/tech-strip"), { ssr: false, loading: TechStripSkeleton }), Placeholder: TechStripSkeleton },
};

type Props = { name: keyof typeof scenes; className?: string };

// Selama Remotion belum siap, skeleton dengan bentuk yang sama tampil di tempatnya.
export function MotionSlot({ name, className = "" }: Props) {
  const [box, near] = useNear<HTMLDivElement>();
  const { Scene, Placeholder } = scenes[name];

  return (
    <div ref={box} aria-hidden="true" className={`relative ${className}`}>
      {near ? <Scene /> : <Placeholder />}
    </div>
  );
}
