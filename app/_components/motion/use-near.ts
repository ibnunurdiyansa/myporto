import { useEffect, useRef, useState } from "react";

// Bernilai true sejak elemen hampir masuk layar, supaya animasi diunduh hanya saat dibutuhkan.
export function useNear<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "300px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, near] as const;
}
