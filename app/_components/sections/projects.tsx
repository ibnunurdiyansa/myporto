import { projects, schoolProject, type Project } from "../../data";
import { DeviceMockup } from "../ui/device-mockup";
import { ExternalLink } from "../ui/external-link";
import { SectionHeading } from "../ui/section-heading";

const tones = {
  mint: { panel: "bg-mint text-coal", soft: "text-coal/75", chip: "bg-white text-coal" },
  peach: { panel: "bg-peach text-coal", soft: "text-coal/75", chip: "bg-white text-coal" },
  coal: { panel: "bg-coal text-white", soft: "text-white/75", chip: "bg-white/15 text-white" },
};

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const tone = tones[project.tone];

  return (
    <article
      className={`grid items-center gap-8 rounded-[1.75rem] p-5 reveal sm:p-8 lg:gap-12 ${flip ? "lg:grid-cols-[1.3fr_1fr]" : "lg:grid-cols-[1fr_1.3fr]"} ${tone.panel}`}
    >
      <div className={flip ? "lg:order-2" : ""}>
        <p className={`text-sm font-medium ${tone.soft}`}>{project.role}</p>
        <h3 className="mt-2 text-2xl leading-[1.1] font-semibold tracking-[-0.035em] text-balance sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-pretty">{project.description}</p>
        <ul className={`mt-2 leading-relaxed ${tone.soft}`}>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ul aria-label="Teknologi" className="mt-4 flex flex-wrap gap-1.5 text-sm font-semibold">
          {project.tech.map((tech) => (
            <li key={tech} className={`rounded-full px-3 py-1 ${tone.chip}`}>
              {tech}
            </li>
          ))}
        </ul>
        {project.note && <p className={`mt-3 text-sm ${tone.soft}`}>{project.note}</p>}
        {project.repo && (
          <ExternalLink
            href={project.repo}
            className="mt-4 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-coal transition hover:-translate-y-0.5 hover:bg-peach"
          >
            Lihat kode di GitHub
          </ExternalLink>
        )}
      </div>
      <DeviceMockup project={project} flip={flip} />
    </article>
  );
}

export function Projects() {
  return (
    <section id="proyek" aria-labelledby="proyek-judul" className="mx-auto mt-14 max-w-6xl px-3 sm:mt-20 sm:px-5">
      <SectionHeading id="proyek-judul">Proyek pilihan</SectionHeading>
      <ul className="mt-7 space-y-3">
        {projects.map((project, index) => (
          <li key={project.title}>
            <ProjectRow project={project} flip={index % 2 === 1} />
          </li>
        ))}
        <li>
          <article className="grid gap-4 rounded-[1.75rem] bg-raised p-5 reveal sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <p className="text-sm font-medium text-muted">{schoolProject.role}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{schoolProject.title}</h3>
              <ul aria-label="Teknologi" className="mt-3 flex flex-wrap gap-1.5 text-sm font-semibold">
                {schoolProject.tech.map((tech) => (
                  <li key={tech} className="rounded-full bg-page px-3 py-1">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <p className="max-w-md leading-relaxed">
              {schoolProject.description} {schoolProject.result}
            </p>
          </article>
        </li>
      </ul>
    </section>
  );
}
