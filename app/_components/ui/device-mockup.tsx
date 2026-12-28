import type { StaticImageData } from "next/image";
import type { Project } from "../../data";
import { ProjectDemo } from "../motion/project-demo";
import { Screenshot } from "./screenshot";

const screen = ({ src, width, height }: StaticImageData) => ({ src, width, height });

// Mockup statis dengan ukuran 800 x 520; ProjectDemo memutar versi bergeraknya tepat di atasnya.
export function DeviceMockup({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <div className="@container relative aspect-[800/520] w-full">
      <Screenshot
        src={project.desktop.src}
        alt={project.desktop.alt}
        sizes="(min-width: 1024px) 560px, 85vw"
        className={`absolute top-0 aspect-[712/445] w-[89%] rounded-[2cqw] border-[0.625cqw] border-coal bg-white ring-1 ring-white/25 ${flip ? "right-0" : "left-0"}`}
      />
      <Screenshot
        src={project.mobile.src}
        alt={project.mobile.alt}
        sizes="(min-width: 1024px) 130px, 20vw"
        className={`absolute bottom-0 aspect-[168/348] w-[21%] rounded-[3.5cqw] border-[0.75cqw] border-coal bg-white ring-1 ring-white/25 ${flip ? "left-0" : "right-0"}`}
      />
      <ProjectDemo desktop={screen(project.desktop.full)} mobile={screen(project.mobile.full)} flip={flip} />
    </div>
  );
}
