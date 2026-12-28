import { activities, education, experience, profile, skills, type Entry } from "../../data";
import { MotionSlot } from "../motion/motion-slot";
import { BentoCard } from "../ui/bento-card";
import { SectionHeading } from "../ui/section-heading";

const skillSize = ["text-xl", "text-lg", "text-base"];

function EntryList({ entries, columns = false }: { entries: Entry[]; columns?: boolean }) {
  return (
    <ol className={columns ? "grid gap-5 sm:grid-cols-2" : "flex grow flex-col justify-between gap-5"}>
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period}`} className="relative pl-5">
          <span aria-hidden="true" className="absolute top-1 bottom-0 left-0 w-1 rounded-full bg-accent/70" />
          <h4 className="leading-snug font-semibold">{entry.title}</h4>
          <p className="mt-0.5 text-sm text-muted">
            {entry.place}, {entry.period}
          </p>
          {entry.detail && <p className="mt-1 text-[0.95rem] leading-relaxed">{entry.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

export function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-judul" className="mx-auto mt-14 max-w-6xl px-3 sm:mt-20 sm:px-5">
      <SectionHeading id="tentang-judul">Tentang saya</SectionHeading>
      <div className="mt-7 grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-6 lg:row-span-2">
          <BentoCard label="Pengalaman kerja" className="grow">
            <EntryList entries={experience} />
          </BentoCard>
          <BentoCard label="Pendidikan">
            <EntryList entries={education} columns />
          </BentoCard>
        </div>

        <BentoCard label="Dari database ke antarmuka" className="lg:col-span-6">
          <MotionSlot name="dataFlow" className="mx-auto aspect-[640/440] w-full max-w-md" />
          <p className="sr-only">
            Ilustrasi: data barang diisi di formulir, tersimpan di database, lalu muncul di laporan stok.
          </p>
        </BentoCard>

        <div className="grid gap-3 sm:grid-cols-5 lg:col-span-6">
          <BentoCard label="Keahlian" className="sm:col-span-3">
            <dl className="space-y-3">
              {skills.map((group, index) => (
                <div key={group.level}>
                  <dt className="text-sm text-muted">{group.level}</dt>
                  <dd className={`leading-snug font-semibold tracking-tight ${skillSize[index]}`}>
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </BentoCard>

          <BentoCard label="Lokasi" className="min-h-48 sm:col-span-2">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 size-64 -translate-1/2 rounded-full bg-[repeating-radial-gradient(circle,transparent_0_1.4rem,var(--line)_1.4rem_1.5rem)] mask-radial-from-20% mask-radial-to-70%"
            />
            <div aria-hidden="true" className="relative mx-auto my-auto grid size-4 place-items-center">
              <span className="absolute size-4 rounded-full bg-flame motion-safe:animate-ping" />
              <span className="size-4 rounded-full bg-brick" />
            </div>
            <p className="relative mt-4 text-center text-sm font-semibold">{profile.location}</p>
          </BentoCard>
        </div>

        <BentoCard label="Kegiatan" className="lg:col-span-12">
          <EntryList entries={activities} columns />
        </BentoCard>
      </div>
    </section>
  );
}
