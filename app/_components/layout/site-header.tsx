import { MotionToggle } from "../motion/motion-toggle";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "#proyek", label: "Proyek" },
  { href: "#tentang", label: "Tentang", show: "hidden min-[24rem]:block" },
  { href: "#sertifikat", label: "Sertifikat", show: "hidden md:block" },
  { href: "#kontak", label: "Kontak" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-5 z-30 mx-5 sm:top-8 sm:mx-9">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full bg-raised/90 pr-2 pl-5 shadow-lg shadow-coal/10 backdrop-blur-lg sm:pl-7">
        <a href="#konten" className="text-lg font-bold tracking-tight" aria-label="Ibnu Nurdiyansa, ke atas">
          Ibnu<span className="text-accent">.</span>
        </a>
        <div className="flex items-center">
          <nav aria-label="Navigasi utama">
            <ul className="flex text-sm font-medium sm:text-base">
              {nav.map((item) => (
                <li key={item.href} className={item.show}>
                  <a
                    href={item.href}
                    className="block rounded-full px-2.5 py-2.5 transition-colors hover:bg-card sm:px-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <MotionToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
