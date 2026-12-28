"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Skeleton } from "./skeleton";

type Props = { src: StaticImageData; alt: string; sizes: string; className?: string };

// Skeleton berada di belakang gambar, jadi gambar tetap tampil walaupun JavaScript mati.
export function Screenshot({ src, alt, sizes, className = "" }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={`block overflow-hidden ${className}`}>
      {!loaded && <Skeleton className="absolute inset-0" />}
      <Image
        ref={(image) => {
          if (image?.complete && image.naturalWidth > 0) setLoaded(true);
        }}
        src={src}
        alt={alt}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className="relative block h-auto w-full"
      />
    </span>
  );
}
