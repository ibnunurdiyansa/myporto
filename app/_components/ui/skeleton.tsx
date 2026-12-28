// Kerangka berkilau yang tampil selama konten aslinya belum siap.
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block bg-linear-100 from-line from-35% via-sheen via-50% to-line to-65% bg-size-[300%_100%] motion-safe:animate-shimmer ${className}`}
    />
  );
}
