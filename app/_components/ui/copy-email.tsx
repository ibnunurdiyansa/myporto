"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  const label = { idle: "Salin email", copied: "Email tersalin", failed: "Gagal menyalin" }[status];

  return (
    <button
      type="button"
      onClick={copy}
      className="min-w-44 cursor-pointer rounded-full bg-white px-6 py-3.5 font-semibold text-coal transition hover:-translate-y-0.5 hover:bg-peach"
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}
