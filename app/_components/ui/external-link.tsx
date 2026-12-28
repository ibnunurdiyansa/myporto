import type { ReactNode } from "react";

type Props = { href: string; className?: string; children: ReactNode };

export function ExternalLink({ href, className, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (buka di tab baru)</span>
    </a>
  );
}
