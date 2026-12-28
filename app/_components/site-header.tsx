import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "#proyek", label: "Proyek" },
  { href: "#keahlian", label: "Keahlian", show: "hidden sm:block" },
  { href: "#perjalanan", label: "Perjalanan", show: "hidden min-[22.5rem]:block" },
  { href: "#kontak", label: "Kontak" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-page/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-3 px-5 sm:px-10">
        <a href="#konten" className="display text-lg" aria-label="Ibnu Nurdiyansa, ke atas">
          Ibnu<span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Navigasi utama">
            <ul className="flex text-sm font-medium sm:text-base">
              {nav.map((item) => (
                <li key={item.href} className={item.show}>
                  <a
                    href={item.href}
                    className="block rounded-full px-2.5 py-2.5 transition-colors hover:bg-raised sm:px-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
