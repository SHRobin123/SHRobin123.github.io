import { Award, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import education from "../data/education";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const types = {
  education: { label: "Education", icon: GraduationCap },
  course: { label: "Course", icon: BookOpen },
  certification: { label: "Certification", icon: Award },
  experience: { label: "Experience", icon: Briefcase },
};

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-white/[0.05]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Education & Learning"
          id="education-title"
          title="Where I'm learning"
          description="My academic studies and the structured courses that shape how I build software."
        />

        <ol className="relative max-w-3xl space-y-6 border-l border-white/10 pl-8 sm:pl-10">
          {education.map((entry, index) => {
            const type = types[entry.type] ?? types.education;
            const TypeIcon = type.icon;
            return (
              <Reveal as="li" key={`${entry.organization}-${entry.title}`} delay={index * 80} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[3.125rem] grid size-9 place-items-center rounded-full border border-white/10 bg-ink-900 text-violet sm:-left-[3.625rem]"
                >
                  <TypeIcon className="size-4" />
                </span>
                <article className="card p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="rounded-full border border-violet/25 bg-violet/10 px-2.5 py-0.5 text-xs font-medium text-violet-200">
                      {type.label}
                    </span>
                    {entry.period && <span className="font-mono text-xs text-slate-400">{entry.period}</span>}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{entry.organization}</h3>
                  <p className="mt-1 font-medium text-slate-200">{entry.title}</p>
                  {entry.details && <p className="mt-1 text-sm text-cyan/90">{entry.details}</p>}
                  {entry.description && (
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">{entry.description}</p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
