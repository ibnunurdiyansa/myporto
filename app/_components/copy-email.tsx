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
      className="btn btn-solid min-w-44 cursor-pointer"
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}
