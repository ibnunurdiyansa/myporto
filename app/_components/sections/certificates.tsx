import { certificates } from "../../data";
import { ExternalLink } from "../ui/external-link";
import { SectionHeading } from "../ui/section-heading";

export function Certificates() {
  return (
    <section
      id="sertifikat"
      aria-labelledby="sertifikat-judul"
      className="mx-auto mt-14 max-w-6xl px-3 sm:mt-20 sm:px-5"
    >
      <SectionHeading id="sertifikat-judul">Sertifikat</SectionHeading>
      <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((item) => (
          <li
            key={item.title}
            className="flex flex-col rounded-3xl bg-raised p-5 shadow-lg shadow-coal/5 reveal sm:min-h-44"
          >
            <p className="text-3xl font-semibold tracking-[-0.04em] text-accent">{item.year}</p>
            <h3 className="mt-6 leading-snug font-semibold text-balance sm:mt-auto">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.issuer}</p>
            {item.url && (
              <ExternalLink
                href={item.url}
                className="mt-2 w-fit text-sm font-semibold text-accent underline underline-offset-4 hover:no-underline"
              >
                Lihat kredensial
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
