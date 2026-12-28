import { Skeleton } from "../ui/skeleton";

export function OrbitSkeleton() {
  return (
    <div className="absolute inset-[14%] rounded-full bg-linear-160 from-flame to-flame/0 to-85% motion-safe:animate-pulse" />
  );
}

export function DataFlowSkeleton() {
  return (
    <div className="absolute inset-0 grid grid-cols-[5fr_6fr] grid-rows-[3fr_2fr] gap-[4%]">
      <Skeleton className="rounded-2xl" />
      <Skeleton className="rounded-2xl" />
      <Skeleton className="col-span-2 rounded-2xl" />
    </div>
  );
}

export function TechStripSkeleton() {
  return (
    <div className="absolute inset-0 flex items-center gap-4 overflow-hidden">
      {["w-40", "w-28", "w-32", "w-44", "w-28", "w-36", "w-40", "w-32"].map((width, index) => (
        <Skeleton key={index} className={`h-12 shrink-0 rounded-full ${width}`} />
      ))}
    </div>
  );
}
