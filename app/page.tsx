import { SiteHeader } from "./_components/layout/site-header";
import { About } from "./_components/sections/about";
import { Certificates } from "./_components/sections/certificates";
import { Contact } from "./_components/sections/contact";
import { Hero } from "./_components/sections/hero";
import { Projects } from "./_components/sections/projects";
import { TechStrip } from "./_components/sections/tech-strip";

export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only z-40 rounded-full bg-coal px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Langsung ke isi
      </a>
      <SiteHeader />
      <main id="konten" className="pt-3 sm:pt-5">
        <Hero />
        <TechStrip />
        <Projects />
        <About />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}
