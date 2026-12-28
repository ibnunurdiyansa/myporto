import { skills } from "../data";

const size = [
  "text-[clamp(1.75rem,3.9cqw,3.1rem)] text-white",
  "text-[clamp(1.35rem,2.6cqw,2.05rem)] text-sky",
  "text-[clamp(1.1rem,1.8cqw,1.4rem)] text-sky",
];

export function Skills() {
  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-judul"
      className="panel-navy rings mx-3 mt-24 rounded-[2rem] text-white sm:mx-5 sm:mt-32"
    >
      <div className="mx-auto max-w-[80rem] px-5 py-14 sm:px-10 sm:py-20">
        <div className="reveal">
          <h2 id="keahlian-judul" className="section-title">
            Keahlian
          </h2>
          <p className="mt-3 max-w-md text-lg text-sky">Semakin besar tulisannya, semakin saya kuasai.</p>
        </div>
        <dl className="@container mt-10 sm:mt-14">
          {skills.map((group, index) => (
            <div
              key={group.level}
              className="reveal grid gap-3 border-t border-white/15 py-7 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:py-9"
            >
              <dt className="font-medium text-sky">{group.level}</dt>
              <dd>
                <ul className={`display flex flex-wrap gap-x-[0.9em] gap-y-[0.3em] ${size[index]}`}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
