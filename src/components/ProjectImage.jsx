import { useState } from "react";
import { ImageOff } from "lucide-react";

/** Project screenshot with a tidy placeholder when the image is missing. */
export default function ProjectImage({ project, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width="1280"
        height="800"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-linear-to-br from-[#161b3d] via-ink-850 to-[#0b2030] ${className}`}
    >
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <span className="relative font-display text-2xl font-semibold tracking-tight text-slate-200/90">
        {project.title}
      </span>
      <span className="relative inline-flex items-center gap-1.5 text-xs text-slate-500">
        <ImageOff className="size-3.5" aria-hidden="true" />
        Screenshot coming soon
      </span>
    </div>
  );
}
