import { MotionSlot } from "../motion/motion-slot";

// Hiasan saja: daftar keahlian yang bisa dibaca pembaca layar ada di bagian Tentang.
export function TechStrip() {
  return <MotionSlot name="techStrip" className="mt-4 h-16 overflow-hidden mask-x-from-90% mask-x-to-100%" />;
}
