import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import ProjectBadges from "./ProjectBadges";
import ProjectImage from "./ProjectImage";
import ProjectLinks from "./ProjectLinks";

/** Accessible project details dialog (uses the native <dialog> element). */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  // Close when clicking the dark backdrop outside the panel
  const handleClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleClick}
      aria-labelledby="project-dialog-title"
      className="project-dialog m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-0 text-slate-300 shadow-2xl backdrop:bg-transparent"
    >
      <div className="max-h-[85svh] overflow-y-auto">
        <div className="relative">
          <ProjectImage project={project} className="aspect-[16/9] w-full" />
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            className="absolute top-3 right-3 grid size-9 place-items-center rounded-full border border-white/15 bg-ink-950/80 text-slate-200 backdrop-blur hover:bg-ink-950"
            aria-label="Close project details"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs tracking-wider text-cyan/90 uppercase">{project.category}</span>
            <ProjectBadges project={project} />
          </div>
          <h3 id="project-dialog-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-4 leading-relaxed text-slate-300">{project.fullDescription || project.shortDescription}</p>

          {project.technologies.length > 0 && (
            <>
              <h4 className="mt-6 text-sm font-semibold text-slate-200">Technologies</h4>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-8">
            <ProjectLinks project={project} size="md" />
          </div>
        </div>
      </div>
    </dialog>
  );
}
