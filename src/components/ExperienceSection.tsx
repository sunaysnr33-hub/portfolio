import { Briefcase, Calendar, MapPin, CheckSquare } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="neo-box-sm inline-flex items-center gap-1.5 bg-[#A3E635] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest">
              <Briefcase className="h-3.5 w-3.5" strokeWidth={2.75} />
              Work Experience
            </span>
            <h2 className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Where I Build
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs font-bold uppercase text-black/70">
            Hands-on software engineering &amp; full-stack system delivery.
          </p>
        </div>

        {/* Experience Timeline Card(s) */}
        <div className="space-y-6">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="neo-box-lg overflow-hidden bg-white"
            >
              {/* Colored Header Band */}
              <div
                style={{ backgroundColor: item.accent }}
                className="flex flex-col justify-between gap-4 border-b-[3px] border-black p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="border-2 border-black bg-black px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#A3E635]">
                      {item.status}
                    </span>
                    <span className="inline-flex items-center gap-1 border-2 border-black bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold">
                      <Calendar className="h-3 w-3" strokeWidth={2.75} />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 border-2 border-black bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold">
                      <MapPin className="h-3 w-3" strokeWidth={2.75} />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-base font-extrabold text-black/85 sm:text-lg">
                    {item.company}
                  </p>
                </div>

                {/* Big Company Monogram Box */}
                <div className="neo-box hidden h-18 w-18 shrink-0 flex-col items-center justify-center bg-white font-mono sm:flex">
                  <span className="text-2xl font-black leading-none">SE</span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase">
                    2026
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                <p className="text-base font-semibold leading-relaxed text-black/85 sm:text-lg">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 border-2 border-black bg-[#FFFDF5] p-3.5 text-sm font-semibold leading-snug"
                    >
                      <CheckSquare
                        className="mt-0.5 h-4 w-4 shrink-0 text-black"
                        strokeWidth={2.75}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Tags */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-black pt-4">
                  <span className="mr-1 font-mono text-xs font-black uppercase">
                    Core Stack:
                  </span>
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-black bg-[#FFDB58] px-2.5 py-1 font-mono text-xs font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
