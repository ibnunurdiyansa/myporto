import { certificates } from "../data";
import { ExternalLink } from "./external-link";

const years = [...new Set(certificates.map((item) => item.year))];

export function Certificates() {
  return (
    <section id="sertifikat" aria-labelledby="sertifikat-judul" className="shell">
      <h2 id="sertifikat-judul" className="section-title reveal">
        Sertifikat
      </h2>
      <div className="mt-10 space-y-3 sm:mt-12">
        {years.map((year) => (
          <div
            key={year}
            className="certificate reveal grid gap-5 rounded-3xl p-6 sm:p-8 lg:grid-cols-[14rem_1fr] lg:gap-10"
          >
            <h3 className="display text-4xl text-accent sm:text-5xl">{year}</h3>
            <ul className="grid content-start gap-x-10 gap-y-7 sm:grid-cols-2">
              {certificates
                .filter((item) => item.year === year)
                .map((item) => (
                  <li key={item.title}>
                    <p className="leading-snug font-semibold text-balance sm:text-lg">{item.title}</p>
                    <p className="mt-1 text-muted">{item.issuer}</p>
                    {item.url && (
                      <ExternalLink
                        href={item.url}
                        className="mt-2 inline-block font-semibold text-accent underline decoration-2 underline-offset-4 hover:no-underline"
                      >
                        Lihat kredensial
                      </ExternalLink>
                    )}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
