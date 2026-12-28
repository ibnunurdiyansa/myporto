import { Certificates } from "./_components/certificates";
import { Contact } from "./_components/contact";
import { Hero } from "./_components/hero";
import { Projects } from "./_components/projects";
import { SiteHeader } from "./_components/site-header";
import { Skills } from "./_components/skills";
import { Timeline } from "./_components/timeline";

export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only z-40 rounded-full bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Langsung ke isi
      </a>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <Projects />
        <Skills />
        <Timeline />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}
