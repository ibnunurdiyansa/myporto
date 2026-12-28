import type { CSSProperties } from "react";
import { timeline, type Entry } from "../data";

const FIRST = 2018;
const YEARS = Array.from({ length: 9 }, (_, i) => FIRST + i);
const percent = (year: number) => ((year - FIRST) / YEARS.length) * 100;

function Row({ entry }: { entry: Entry }) {
  const left = percent(entry.start);
  const labelBefore = left > 35;
  const style = {
    "--start": `${left}%`,
    "--span": `${percent(entry.end) - left}%`,
  } as CSSProperties;

  return (
    <li className="timeline-row">
      <div>
        <h4 className="text-lg leading-snug font-semibold">{entry.title}</h4>
        <p className="mt-0.5 text-muted">{entry.place}</p>
        {entry.detail && <p className="mt-2 max-w-prose leading-relaxed">{entry.detail}</p>}
      </div>
      <div className="timeline-track" style={style} data-label={labelBefore ? "before" : "after"}>
        <span aria-hidden="true" className="timeline-bar" />
        <span className="timeline-period">{entry.period}</span>
      </div>
    </li>
  );
}

export function Timeline() {
  return (
    <section id="perjalanan" aria-labelledby="perjalanan-judul" className="shell">
      <h2 id="perjalanan-judul" className="section-title reveal">
        Perjalanan
      </h2>
      <div className="mt-10 sm:mt-12">
        <div aria-hidden="true" className="timeline-axis">
          {YEARS.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
        {timeline.map((group) => (
          <div key={group.title} data-tone={group.tone} className="timeline-group">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <span aria-hidden="true" className="size-3.5 rounded-full bg-(--tone)" />
              {group.title}
            </h3>
            <ul>
              {group.entries.map((entry) => (
                <Row key={`${entry.title}-${entry.period}`} entry={entry} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
