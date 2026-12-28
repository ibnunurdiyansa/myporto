import type { ReactNode } from "react";

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance reveal sm:text-4xl"
    >
      {children}
    </h2>
  );
}
