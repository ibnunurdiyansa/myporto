import Image from "next/image";
import { projects, schoolProject, type Project } from "../data";
import { ExternalLink } from "./external-link";

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="project" data-theme-project={project.theme} data-flip={flip || undefined}>
      <div className="project-text">
        <div>
          <p className="project-soft font-medium">{project.role}</p>
          <h3 className="display mt-3 text-2xl text-balance sm:text-3xl xl:text-4xl">{project.title}</h3>
          <p className="mt-4 max-w-md leading-relaxed sm:text-lg">{project.description}</p>
          <ul className="project-soft mt-4 max-w-md space-y-2 leading-relaxed">
            {project.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-0.5 w-4 shrink-0 bg-current" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="flex flex-wrap gap-2 text-sm font-semibold" aria-label="Teknologi">
            {project.tech.map((tech) => (
              <li key={tech} className="project-chip rounded-full px-3.5 py-1.5">
                {tech}
              </li>
            ))}
          </ul>
          {project.note && <p className="project-soft mt-4 text-sm">{project.note}</p>}
          {project.repo && (
            <ExternalLink
              href={project.repo}
              className="btn mt-5 bg-white text-navy hover:bg-sky"
            >
              Lihat kode di GitHub
            </ExternalLink>
          )}
        </div>
      </div>
      <div className="project-stage">
        <div className="project-desktop">
          <Image
            src={project.desktop.src}
            alt={project.desktop.alt}
            sizes="(min-width: 1024px) 720px, 95vw"
            className="h-auto w-full"
          />
        </div>
        <Image
          src={project.mobile.src}
          alt={project.mobile.alt}
          sizes="(min-width: 1024px) 190px, 28vw"
          className="project-phone"
        />
      </div>
    </article>
  );
}

function Ticket() {
  return (
    <article className="ticket reveal mt-6 text-[#4a1a07]">
      <div className="ticket-part flex-1">
        <p className="font-medium">{schoolProject.role}</p>
        <h3 className="display mt-3 text-2xl sm:text-3xl">{schoolProject.title}</h3>
        <p className="mt-3 max-w-xl leading-relaxed">{schoolProject.description}</p>
      </div>
      <div className="ticket-part ticket-stub lg:w-[22rem]">
        <p className="display text-xl sm:text-2xl">
          {schoolProject.tech.map((tech) => (
            <span key={tech} className="block">
              {tech}
            </span>
          ))}
        </p>
        <p className="mt-3 leading-relaxed">{schoolProject.result}</p>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="proyek" aria-labelledby="proyek-judul" className="shell">
      <h2 id="proyek-judul" className="section-title reveal">
        Proyek pilihan
      </h2>
      <ul className="project-stack">
        {projects.map((project, index) => (
          <li key={project.title}>
            <ProjectCard project={project} flip={index % 2 === 1} />
          </li>
        ))}
      </ul>
      <Ticket />
    </section>
  );
}
