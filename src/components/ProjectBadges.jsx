import { Star } from "lucide-react";

const statusStyles = {
  Completed: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  "In Progress": "border-amber-400/25 bg-amber-400/10 text-amber-300",
  Planned: "border-sky-400/25 bg-sky-400/10 text-sky-300",
};

const badge = "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium";

/** Featured / status / starter-slot labels for a project. */
export default function ProjectBadges({ project }) {
  return (
    <>
      {project.featured && (
        <span className={`${badge} border-violet/30 bg-violet/15 text-violet-200`}>
          <Star className="size-3 fill-current" aria-hidden="true" />
          Featured
        </span>
      )}
      {project.status && (
        <span className={`${badge} ${statusStyles[project.status] ?? "border-white/15 bg-white/5 text-slate-300"}`}>
          {project.status}
        </span>
      )}
      {project.starter && (
        <span className={`${badge} border-dashed border-slate-500/50 bg-ink-950/70 text-slate-300`}>
          Starter slot
        </span>
      )}
    </>
  );
}
