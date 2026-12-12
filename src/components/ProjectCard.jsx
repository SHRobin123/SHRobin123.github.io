import { ArrowUpRight } from "lucide-react";
import ProjectBadges from "./ProjectBadges";
import ProjectImage from "./ProjectImage";
import ProjectLinks from "./ProjectLinks";

export default function ProjectCard({ project, onOpenDetails }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-ink-850/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)] ${
        project.featured
          ? "border-violet/30 hover:border-violet/55"
          : project.starter
            ? "border-dashed border-white/12 hover:border-white/25"
            : "border-white/[0.07] hover:border-white/20"
      }`}
    >
      <div className="relative overflow-hidden">
        <ProjectImage
          project={project}
          className="aspect-[16/10] w-full transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <ProjectBadges project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-xs tracking-wider text-cyan/90 uppercase">{project.category}</p>
        <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.shortDescription}</p>

        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            View details<span className="sr-only"> about {project.title}</span>
            <ArrowUpRight
              className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
