import { profile } from "../data";
import { CopyEmail } from "./copy-email";
import { ExternalLink } from "./external-link";

export function Contact() {
  return (
    <section
      id="kontak"
      aria-labelledby="kontak-judul"
      className="panel-brick rings mx-3 mt-24 mb-3 rounded-[2rem] text-white sm:mx-5 sm:mt-32 sm:mb-5"
    >
      <div className="mx-auto max-w-[80rem] px-5 pt-14 pb-8 sm:px-10 sm:pt-20">
        <h2 id="kontak-judul" className="section-title">
          Hubungi saya
        </h2>
        <p className="mt-4 max-w-md text-lg">Ada pertanyaan atau ingin membahas proyek? Kirim email, atau chat lewat WhatsApp.</p>
        <div className="@container mt-10 sm:mt-14">
          <a
            href={`mailto:${profile.email}`}
            className="block w-fit text-[clamp(1.05rem,6.1cqw,3.25rem)] leading-tight font-semibold tracking-[-0.025em] underline decoration-white/40 decoration-[0.06em] underline-offset-[0.14em] transition-colors hover:decoration-white"
          >
            {profile.email}
          </a>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <CopyEmail email={profile.email} />
          <ExternalLink href={profile.whatsapp} className="btn btn-glass">
            Chat di WhatsApp
          </ExternalLink>
          <ExternalLink href={profile.linkedin} className="btn btn-glass">
            LinkedIn
          </ExternalLink>
        </div>
        <footer className="mt-14 border-t border-white/25 pt-6 sm:mt-20">
          <p>
            © 2026 {profile.name}, {profile.location}
          </p>
        </footer>
      </div>
    </section>
  );
}
