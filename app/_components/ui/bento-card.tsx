import type { ReactNode } from "react";

type Props = { label: string; className?: string; children: ReactNode };

export function BentoCard({ label, className = "", children }: Props) {
  return (
    <section
      className={`relative flex flex-col overflow-hidden rounded-3xl border-[3px] border-raised bg-card p-4 shadow-lg shadow-coal/5 reveal sm:p-5 ${className}`}
    >
      <h3 className="mb-4 w-fit rounded-full bg-raised px-3.5 py-1 text-sm font-semibold shadow-sm shadow-coal/10">
        {label}
      </h3>
      {children}
    </section>
  );
}
