import { profile } from "../../data";
import { CopyEmail } from "../ui/copy-email";
import { ExternalLink } from "../ui/external-link";

const outline =
  "rounded-full px-6 py-3.5 font-semibold inset-ring inset-ring-white/50 transition hover:-translate-y-0.5 hover:bg-white/10";

export function Contact() {
  return (
    <section
      id="kontak"
      aria-labelledby="kontak-judul"
      className="relative isolate mx-3 mt-14 mb-3 overflow-hidden rounded-[2rem] bg-coal text-white sm:mx-5 sm:mt-20 sm:mb-5"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 -bottom-72 -z-10 size-[30rem] rounded-full bg-linear-160 from-flame to-flame/0 to-80% max-lg:hidden"
      />
      <div className="@container mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
        <h2 id="kontak-judul" className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          Hubungi saya
        </h2>
        <p className="mt-4 max-w-md text-lg text-white/75">
          Ada pertanyaan atau ingin membahas proyek? Kirim email, atau chat lewat WhatsApp.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 block w-fit text-[clamp(1.05rem,5.6cqw,3rem)] leading-tight font-semibold tracking-[-0.03em] underline decoration-white/40 decoration-[0.06em] underline-offset-[0.14em] transition-colors hover:decoration-white"
        >
          {profile.email}
        </a>
        <div className="mt-9 flex flex-wrap gap-3">
          <CopyEmail email={profile.email} />
          <ExternalLink href={profile.whatsapp} className={outline}>
            Chat di WhatsApp
          </ExternalLink>
          <ExternalLink href={profile.linkedin} className={outline}>
            LinkedIn
          </ExternalLink>
        </div>
        <footer className="mt-16 border-t border-white/20 pt-6 sm:mt-20">
          <p>
            © 2026 {profile.name}, {profile.location}
          </p>
        </footer>
      </div>
    </section>
  );
}
