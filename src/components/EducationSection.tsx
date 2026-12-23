import { Award, GraduationCap, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Education Heading */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="neo-box-sm inline-flex items-center gap-1.5 bg-[#FF90E8] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest">
              <GraduationCap className="h-4 w-4" strokeWidth={2.5} />
              Academic Background
            </span>
            <h2 className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Education
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs font-bold uppercase text-black/70">
            Strong CS foundations specialized in cybersecurity.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((edu, index) => (
            <article
              key={edu.institution}
              className="neo-box neo-card-hover flex flex-col bg-white"
            >
              {/* Colored Top Strip */}
              <div
                style={{ backgroundColor: edu.accent }}
                className="flex items-center justify-between border-b-[3px] border-black px-4 py-3"
              >
                <span className="font-mono text-[10px] font-black uppercase tracking-widest">
                  {edu.tag}
                </span>
                <span className="border-2 border-black bg-white px-2 py-0.5 font-mono text-xs font-black">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-black leading-snug tracking-tight">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm font-extrabold text-black/80">
                  {edu.institution}
                </p>

                <p className="mt-3 text-sm font-medium leading-relaxed text-black/75">
                  {edu.details}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-black pt-4">
                  <span className="border-2 border-black bg-[#FFFDF5] px-2.5 py-1 font-mono text-xs font-bold">
                    {edu.period}
                  </span>
                  <span
                    style={{ backgroundColor: edu.accent }}
                    className="border-2 border-black px-2.5 py-1 font-mono text-xs font-black shadow-[2px_2px_0px_0px_#000]"
                  >
                    {edu.score}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Certifications Sub-section */}
        <div className="mt-16">
          <div className="mb-7 flex items-center gap-3">
            <span className="neo-box-sm flex h-10 w-10 items-center justify-center bg-[#FFDB58]">
              <Award className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                Certifications
              </h3>
              <p className="font-mono text-[11px] font-bold uppercase text-black/65">
                Verified credentials &amp; continuous learning
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                style={{ backgroundColor: cert.accent }}
                className="neo-box neo-card-hover flex flex-col justify-between p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="border-2 border-black bg-white px-2 py-0.5 font-mono text-[10px] font-black uppercase">
                    {cert.code}
                  </span>
                  <BadgeCheck className="h-6 w-6 shrink-0" strokeWidth={2.4} />
                </div>

                <div className="mt-4">
                  <h4 className="text-lg font-black leading-snug">
                    {cert.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs font-bold uppercase text-black/80">
                    {cert.issuer}
                  </p>
                </div>

                <span className="mt-4 inline-block w-fit border-2 border-black bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                  {cert.topic}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
